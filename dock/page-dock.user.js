// ==UserScript==
// @name         PageDock
// @namespace    http://tampermonkey.net/
// @version      1.3.9
// @description  悬浮坞。界面写在真实页面上；多个脚本引用时共用同一个实例。
// @author       ron
// @match        *://*/*
// @run-at       document-start
// @grant        none
// @license      MIT
// ==/UserScript==
(function (factory) {
    const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    if (page.__PAGE_DOCK__) return;
    const api = factory();
    const stub = {
        version: '1.3.9',
        mount() { return page.__PAGE_DOCK__ || api; },
        register(item) { return (page.__PAGE_DOCK__ || api).register(item); },
        unregister(id) { return (page.__PAGE_DOCK__ || api).unregister(id); },
        setBadge(id, badge) { return (page.__PAGE_DOCK__ || api).setBadge(id, badge); },
        setChecked(id, checked) { return (page.__PAGE_DOCK__ || api).setChecked(id, checked); },
        setActive(id, active) { return (page.__PAGE_DOCK__ || api).setActive(id, active); },
        close() { return (page.__PAGE_DOCK__ || api).close(); }
    };
    [page, typeof window !== 'undefined' ? window : null, typeof globalThis !== 'undefined' ? globalThis : null].forEach((target) => {
        try { if (target) target.PageDock = stub; } catch {}
    });
    page.__PAGE_DOCK__ = api;
}(function () {
    'use strict';

    const root = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const POS_KEY = 'page-dock-pos-v1';
    const items = new Map();
    let host = null;
    let fab = null;
    let menu = null;
    let open = false;
    // 最近一次操作来自键盘还是指针：决定菜单收起时焦点去哪
    let lastInput = 'pointer';
    // 本次会话记住的位置；localStorage 不可用时也靠它保留拖动结果
    let memPos = null;

    const api = {
        mount() {
            mount();
            return api;
        },
        register(item) {
            if (!item || !item.id || typeof item.onClick !== 'function') return () => {};
            items.set(item.id, {
                id: String(item.id),
                label: String(item.label || item.id),
                title: String(item.title || item.label || item.id),
                badge: item.badge ? String(item.badge) : '',
                enabled: item.enabled !== false,
                active: Boolean(item.active),
                checked: Boolean(item.checked),
                onToggle: typeof item.onToggle === 'function' ? item.onToggle : null,
                onActive: typeof item.onActive === 'function' ? item.onActive : null,
                onClick: item.onClick
            });
            renderMenu();
            return () => api.unregister(item.id);
        },
        unregister(id) {
            items.delete(id);
            renderMenu();
        },
        setBadge(id, badge) {
            const item = items.get(id);
            if (!item) return;
            const next = badge ? String(badge) : '';
            // 接入脚本每次重扫都会调用：值没变直接返回，变了只改这一行的角标，不重建菜单
            if (next === item.badge) return;
            item.badge = next;
            paintBadge(item);
        },
        setChecked(id, checked) {
            const item = items.get(id);
            if (!item) return;
            item.enabled = Boolean(checked);
            item.checked = item.enabled;
            if (!item.enabled) item.active = false;
            paintItem(item);
        },
        setActive(id, active) {
            const item = items.get(id);
            if (!item) return;
            item.active = Boolean(active);
            paintItem(item);
        },
        close() {
            setOpen(false);
        }
    };

    const publish = () => {
        root.PageDock = api;
        try { window.PageDock = api; } catch {}
    };

    const point = (event) => (event.touches && event.touches[0]) || (event.changedTouches && event.changedTouches[0]) || event;
    const readPos = () => {
        if (memPos) return memPos;
        try {
            const saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
            if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) return saved;
        } catch {}
        return null;
    };
    const defaultPos = () => ({ x: window.innerWidth - 56, y: window.innerHeight - 88 });
    const clamp = (x, y) => ({
        x: Math.min(Math.max(8, x), Math.max(8, window.innerWidth - 44)),
        y: Math.min(Math.max(8, y), Math.max(8, window.innerHeight - 44))
    });
    const place = (x, y, persist) => {
        if (!host) return;
        const next = clamp(x, y);
        host.style.left = next.x + 'px';
        host.style.top = next.y + 'px';
        host.dataset.x = String(next.x);
        host.dataset.y = String(next.y);
        if (persist) {
            memPos = next;
            try { localStorage.setItem(POS_KEY, JSON.stringify(next)); } catch {}
        }
    };
    const placeMenu = () => {
        if (!host || !menu) return;
        const rect = host.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const openLeft = rect.left > vw * 0.55;
        const openUp = rect.top > vh * 0.55;
        menu.dataset.side = openLeft ? 'left' : 'right';
        menu.dataset.rise = openUp ? 'up' : 'down';
        // 菜单离浮钮 44px。按所在一侧的剩余空间限高限宽，接入项多或屏幕矮时在菜单里滚动，不出视口
        const roomY = openUp ? rect.bottom - 44 - 8 : vh - rect.top - 44 - 8;
        const roomX = openLeft ? rect.right - 8 : vw - rect.left - 8;
        menu.style.maxHeight = Math.max(120, Math.floor(roomY)) + 'px';
        menu.style.maxWidth = Math.max(148, Math.min(240, Math.floor(roomX))) + 'px';
    };
    const focusFirst = () => {
        if (!menu || menu.hidden) return;
        const first = menu.querySelector('.page-dock-main:not(:disabled), .page-dock-switch');
        if (first) { try { first.focus(); } catch {} }
    };
    const setOpen = (next) => {
        const wasOpen = open;
        open = Boolean(next) && items.size > 0;
        if (!menu || !fab) return;
        const active = pageDocument().activeElement;
        const focusInside = Boolean(active && active !== fab && menu.contains(active));
        if (open) placeMenu();
        menu.hidden = !open;
        fab.setAttribute('aria-expanded', open ? 'true' : 'false');
        fab.classList.toggle('is-open', open);
        // 收起时焦点还在菜单里：键盘操作把焦点还给浮钮；指针操作直接放掉，免得焦点停在看不见的按钮上
        if (wasOpen && !open && focusInside) {
            if (lastInput === 'keyboard') {
                try { fab.focus(); } catch {}
            } else {
                try { active.blur(); } catch {}
            }
        }
    };
    const paintItem = (item) => {
        const row = item.row;
        if (!row) return;
        row.classList.toggle('is-off', !item.enabled);
        row.classList.toggle('is-active', item.active);
        if (item.button) {
            item.button.disabled = !item.enabled;
            item.button.title = item.enabled ? (item.active ? '关闭面板' : '打开面板') : '脚本已关闭';
            item.button.setAttribute('aria-pressed', item.active ? 'true' : 'false');
        }
        if (item.toggle) {
            item.toggle.classList.toggle('is-on', item.enabled);
            item.toggle.title = item.enabled ? '关闭脚本' : '开启脚本';
            item.toggle.setAttribute('aria-label', item.label + ' 脚本');
            item.toggle.setAttribute('aria-checked', item.enabled ? 'true' : 'false');
        }
    };
    const paintBadge = (item) => {
        const button = item.button;
        if (!button) return;
        let badge = item.badgeEl && item.badgeEl.parentNode === button ? item.badgeEl : null;
        if (!item.badge) {
            if (badge) badge.remove();
            item.badgeEl = null;
            return;
        }
        if (!badge) {
            badge = pageDocument().createElement('span');
            badge.className = 'page-dock-badge';
            button.appendChild(badge);
            item.badgeEl = badge;
        }
        if (badge.textContent !== item.badge) badge.textContent = item.badge;
    };
    const renderMenu = () => {
        if (!menu || !host) return;
        const doc = pageDocument();
        // 登记或注销会重建整个菜单：记下焦点所在的控件，重建后放回同一项，键盘操作不丢焦点
        const focused = doc.activeElement && menu.contains(doc.activeElement) ? doc.activeElement.closest('[data-dock-part]') : null;
        const refocus = focused ? { id: focused.dataset.dockId, part: focused.dataset.dockPart } : null;
        menu.replaceChildren();
        items.forEach((item) => {
            const row = doc.createElement('div');
            item.row = row;
            row.className = 'page-dock-item';
            const button = doc.createElement('button');
            item.button = button;
            item.badgeEl = null;
            button.type = 'button';
            button.className = 'page-dock-main';
            button.dataset.dockId = item.id;
            button.dataset.dockPart = 'main';
            button.title = item.enabled ? (item.active ? '关闭面板' : '打开面板') : '脚本已关闭';
            button.disabled = !item.enabled;
            const mark = doc.createElement('span');
            mark.className = 'page-dock-mark';
            mark.textContent = item.label.slice(0, 1);
            const name = doc.createElement('span');
            name.className = 'page-dock-name';
            name.textContent = item.label;
            button.append(mark, name);
            paintBadge(item);
            button.addEventListener('click', (event) => {
                event.stopPropagation();
                if (!item.enabled) return;
                item.active = !item.active;
                paintItem(item);
                try {
                    if (item.onActive) item.onActive(item.active);
                    else if (item.active) item.onClick();
                } finally {
                    // 点名字＝打开或关闭面板，随后收起菜单，避免菜单压在刚打开的面板上
                    setOpen(false);
                }
            });
            if (item.onToggle) {
                const toggle = doc.createElement('button');
                item.toggle = toggle;
                toggle.type = 'button';
                toggle.className = 'page-dock-switch';
                toggle.setAttribute('role', 'switch');
                toggle.dataset.dockId = item.id;
                toggle.dataset.dockPart = 'switch';
                toggle.addEventListener('click', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    const next = !item.enabled;
                    item.enabled = next;
                    item.checked = next;
                    if (!next) item.active = false;
                    paintItem(item);
                    item.onToggle(next);
                });
                row.appendChild(toggle);
            }
            row.insertBefore(button, row.firstChild);
            paintItem(item);
            menu.appendChild(row);
        });
        host.hidden = items.size === 0;
        if (!items.size) setOpen(false);
        if (refocus && open) {
            const target = Array.from(menu.querySelectorAll('[data-dock-part]')).find((el) => el.dataset.dockId === refocus.id && el.dataset.dockPart === refocus.part);
            if (target && !target.disabled) { try { target.focus(); } catch {} }
        }
    };

    const addStyle = (css) => {
        const doc = pageDocument();
        if (doc.getElementById('page-dock-style')) return;
        const style = doc.createElement('style');
        style.id = 'page-dock-style';
        style.textContent = css;
        (doc.head || doc.documentElement).appendChild(style);
    };
    const pageDocument = () => {
        try { return root.document || document; } catch { return document; }
    };
    const mount = () => {
        const doc = pageDocument();
        if (host || !doc.documentElement) return;
        const existing = doc.getElementById('page-dock');
        if (existing) existing.remove();
        addStyle(`
            #page-dock {
                --page-dock-thumb: rgba(255,255,255,0.22);
                --page-dock-thumb-hover: rgba(255,255,255,0.34);
                position: fixed; z-index: 2147483647; width: 36px; height: 36px;
                transform: translate3d(0, 0, 0);
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
                font-size: 13px; font-weight: 400; line-height: 1.4; letter-spacing: normal; text-transform: none;
                color: rgba(255,255,255,0.92); touch-action: none; box-sizing: border-box;
            }
            #page-dock *, #page-dock *::before, #page-dock *::after { box-sizing: border-box; }
            #page-dock[hidden] { display: none !important; }
            #page-dock-fab {
                position: relative;
                width: 36px; height: 36px; padding: 0; border: 0; border-radius: 12px;
                display: flex; align-items: center; justify-content: center;
                background: rgba(28,28,30,0.78); color: rgba(255,255,255,0.82);
                box-shadow: 0 8px 20px rgba(0,0,0,0.28);
                cursor: grab; user-select: none;
            }
            #page-dock-fab:hover { color: #fff; background: rgba(44,44,48,0.88); }
            #page-dock-fab:active { cursor: grabbing; }
            #page-dock-fab.is-open { color: #fff; background: rgba(52,52,58,0.92); }
            #page-dock-menu {
                position: absolute; min-width: 148px; max-width: 240px; max-height: calc(100vh - 96px);
                display: flex; flex-direction: column; gap: 2px;
                padding: 6px; border-radius: 14px;
                overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y;
                scrollbar-width: thin; scrollbar-color: var(--page-dock-thumb) transparent;
                background: rgba(24,24,27,0.9);
                box-shadow: 0 16px 36px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.08);
                transform-origin: bottom left;
            }
            #page-dock-menu::-webkit-scrollbar { width: 8px; height: 8px; }
            #page-dock-menu::-webkit-scrollbar-track,
            #page-dock-menu::-webkit-scrollbar-corner { background: transparent; }
            #page-dock-menu::-webkit-scrollbar-thumb {
                background: var(--page-dock-thumb); border-radius: 999px;
                border: 2px solid transparent; background-clip: content-box;
            }
            #page-dock-menu::-webkit-scrollbar-thumb:hover { background-color: var(--page-dock-thumb-hover); }
            #page-dock-menu[data-side="left"] { right: 0; transform-origin: bottom right; }
            #page-dock-menu[data-side="right"] { left: 0; }
            #page-dock-menu[data-rise="down"] { top: 44px; animation: page-dock-down 160ms cubic-bezier(.2,.8,.2,1); }
            #page-dock-menu[data-rise="up"] { bottom: 44px; transform-origin: top left; animation: page-dock-up 160ms cubic-bezier(.2,.8,.2,1); }
            #page-dock-menu[data-side="left"][data-rise="up"] { transform-origin: top right; }
            #page-dock-menu[hidden] { display: none !important; }
            @keyframes page-dock-down { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
            @keyframes page-dock-up { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
            .page-dock-item {
                position: relative; flex: none;
                display: flex; align-items: center; gap: 8px; min-height: 36px; width: 100%;
                border-radius: 9px; padding: 4px 8px 4px 4px; color: inherit;
            }
            .page-dock-item.is-active { background: rgba(255,255,255,0.12); }
            .page-dock-item.is-active::before {
                content: ""; position: absolute; left: 3px; top: 50%; width: 3px; height: 18px; margin-top: -9px;
                border-radius: 99px; background: rgba(255,255,255,0.9); pointer-events: none;
            }
            .page-dock-item.is-active .page-dock-name { color: #fff; font-weight: 600; }
            .page-dock-item.is-active .page-dock-mark { background: rgba(255,255,255,0.16); color: #fff; }
            .page-dock-item.is-off .page-dock-main { opacity: 0.45; }
            .page-dock-main {
                display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; min-height: 32px;
                border: 0; border-radius: 8px; padding: 4px 6px;
                background: transparent; color: inherit; font: inherit; font-size: 13px;
                text-align: left; cursor: pointer; white-space: nowrap;
            }
            .page-dock-main:hover { background: rgba(255,255,255,0.1); }
            .page-dock-main:disabled { cursor: default; }
            .page-dock-main:disabled:hover { background: transparent; }
            .page-dock-mark {
                width: 22px; height: 22px; flex: none; border-radius: 7px;
                display: inline-flex; align-items: center; justify-content: center;
                background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.72);
                font-size: 12px; font-weight: 650;
            }
            .page-dock-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
            .page-dock-badge {
                flex: none; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 999px;
                background: #0a6fe0; color: #fff; font-size: 11px; font-weight: 600; line-height: 18px; text-align: center;
            }
            .page-dock-switch {
                width: 36px; height: 28px; flex: none; margin-left: auto; padding: 0; border: 0; border-radius: 99px;
                background: transparent; position: relative; cursor: pointer;
            }
            .page-dock-switch::after {
                content: ""; position: absolute; left: 2px; top: 5px; width: 32px; height: 18px; border-radius: 99px;
                background: rgba(255,255,255,0.18);
            }
            .page-dock-switch::before {
                content: ""; position: absolute; top: 7px; left: 4px; width: 14px; height: 14px; border-radius: 50%;
                background: #fff; transition: transform 140ms ease;
            }
            .page-dock-switch.is-on::after { background: rgba(255,255,255,0.42); }
            .page-dock-switch.is-on::before { transform: translateX(14px); }
            @media (pointer: coarse) {
                #page-dock-fab::after { content: ""; position: absolute; top: -4px; right: -4px; bottom: -4px; left: -4px; border-radius: 14px; }
                .page-dock-item { min-height: 44px; padding: 0 4px; }
                .page-dock-main { min-height: 44px; }
                .page-dock-switch { width: 44px; height: 44px; }
                .page-dock-switch::after { left: 6px; top: 13px; }
                .page-dock-switch::before { left: 8px; top: 15px; }
            }
            @media (prefers-reduced-motion: reduce) {
                #page-dock-menu[data-rise] { animation: none; }
                .page-dock-switch::before { transition: none; }
            }
        `);
        host = doc.createElement('div');
        host.id = 'page-dock';
        host.hidden = true;
        fab = doc.createElement('button');
        fab.id = 'page-dock-fab';
        fab.type = 'button';
        fab.title = '工具';
        fab.setAttribute('aria-label', '工具');
        fab.setAttribute('aria-expanded', 'false');
        fab.setAttribute('aria-controls', 'page-dock-menu');
        fab.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.5" cy="3.5" r="1.35" fill="currentColor"/><circle cx="8" cy="3.5" r="1.35" fill="currentColor"/><circle cx="12.5" cy="3.5" r="1.35" fill="currentColor"/><circle cx="3.5" cy="8" r="1.35" fill="currentColor"/><circle cx="8" cy="8" r="1.35" fill="currentColor"/><circle cx="12.5" cy="8" r="1.35" fill="currentColor"/><circle cx="3.5" cy="12.5" r="1.35" fill="currentColor"/><circle cx="8" cy="12.5" r="1.35" fill="currentColor"/><circle cx="12.5" cy="12.5" r="1.35" fill="currentColor"/></svg>';
        menu = doc.createElement('div');
        menu.id = 'page-dock-menu';
        menu.hidden = true;
        menu.setAttribute('role', 'group');
        menu.setAttribute('aria-label', '悬浮坞');
        host.append(menu, fab);
        // 挂在 <html> 下、<body> 前：
        // - 不放进 body：扫描大窗锁滚动时给 body 设 position: fixed，body 成为层叠上下文，放在里面的坞会被压到 #jcs-host 下面；
        //   监听 body 的 MutationObserver 也不会再把坞菜单的变化当成页面变化。
        // - 放在 body 前：同为最高 z-index 的番号库灯箱、字幕提示仍按文档顺序盖在坞上面。
        const body = doc.body;
        if (body && body.parentNode === doc.documentElement) doc.documentElement.insertBefore(host, body);
        else doc.documentElement.appendChild(host);

        memPos = readPos();
        const start0 = memPos || defaultPos();
        place(start0.x, start0.y, false);

        let dragging = false;
        let moved = false;
        let dragKind = '';
        let startX = 0;
        let startY = 0;
        let originX = 0;
        let originY = 0;
        let dragX = 0;
        let dragY = 0;
        // 只在拖动期间往 document 上挂 move / end；平时页面上没有这些监听，包括非 passive 的 touchmove
        const bindDrag = (kind) => {
            dragKind = kind;
            if (kind === 'touch') {
                doc.addEventListener('touchmove', move, { passive: false });
                doc.addEventListener('touchend', end);
                doc.addEventListener('touchcancel', end);
            } else {
                doc.addEventListener('mousemove', move);
                doc.addEventListener('mouseup', end);
            }
        };
        const unbindDrag = () => {
            if (dragKind === 'touch') {
                doc.removeEventListener('touchmove', move, { passive: false });
                doc.removeEventListener('touchend', end);
                doc.removeEventListener('touchcancel', end);
            } else if (dragKind === 'mouse') {
                doc.removeEventListener('mousemove', move);
                doc.removeEventListener('mouseup', end);
            }
            dragKind = '';
        };
        const start = (event) => {
            if (event.target.closest('.page-dock-item')) return;
            if (event.type === 'mousedown' && event.button !== 0) return;
            const p = point(event);
            if (!p) return;
            if (dragging) unbindDrag();
            dragging = true;
            moved = false;
            dragX = Number(host.dataset.x || 0);
            dragY = Number(host.dataset.y || 0);
            startX = dragX;
            startY = dragY;
            originX = p.clientX - dragX;
            originY = p.clientY - dragY;
            bindDrag(event.type === 'touchstart' ? 'touch' : 'mouse');
        };
        const move = (event) => {
            if (!dragging) return;
            const p = point(event);
            if (!p) return;
            const next = clamp(p.clientX - originX, p.clientY - originY);
            // 按离起点的累计距离判断是否在拖：慢慢拖也算，松手后落在新位置，不会弹回原处
            if (!moved && Math.abs(next.x - startX) + Math.abs(next.y - startY) > 4) moved = true;
            if (moved && event.cancelable) event.preventDefault();
            dragX = next.x;
            dragY = next.y;
            host.style.transform = `translate3d(${dragX - Number(host.dataset.x || 0)}px, ${dragY - Number(host.dataset.y || 0)}px, 0)`;
        };
        const end = () => {
            if (!dragging) return;
            dragging = false;
            unbindDrag();
            host.style.transform = 'translate3d(0, 0, 0)';
            if (moved) {
                place(dragX, dragY, true);
                // 拖动后紧跟的 click 会被下面的处理吞掉；松手在浮钮外时不会有这个 click，稍后清掉标记，免得吞掉下一次键盘操作
                setTimeout(() => { moved = false; }, 0);
            }
            if (open) placeMenu();
        };
        fab.addEventListener('mousedown', start);
        fab.addEventListener('touchstart', start, { passive: true });
        host.addEventListener('keydown', () => { lastInput = 'keyboard'; }, true);
        host.addEventListener('pointerdown', () => { lastInput = 'pointer'; }, true);
        host.addEventListener('mousedown', () => { lastInput = 'pointer'; }, true);
        fab.addEventListener('click', (event) => {
            event.stopPropagation();
            if (moved) {
                moved = false;
                return;
            }
            const next = !open;
            setOpen(next);
            // 用 Enter / 空格打开（click 的 detail 为 0）时，把焦点移进菜单第一项
            if (next && open && event.detail === 0) {
                lastInput = 'keyboard';
                focusFirst();
            }
        });
        // Esc 先关悬浮坞菜单：它在最上层，同一次按键不再传给下面脚本去关它们的面板
        doc.addEventListener('keydown', (event) => {
            if (!open || event.key !== 'Escape') return;
            lastInput = 'keyboard';
            event.preventDefault();
            event.stopPropagation();
            if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
            setOpen(false);
        }, true);
        doc.addEventListener('click', (event) => {
            if (!host.contains(event.target)) setOpen(false);
        });
        window.addEventListener('resize', () => {
            // 按记住的位置（或默认右下角）重新夹进视口：窗口缩小再放大后浮钮回到原位，不停在中途
            const pos = readPos() || defaultPos();
            place(pos.x, pos.y, false);
            if (open) placeMenu();
        }, { passive: true });
        renderMenu();
    };

    const boot = () => api.mount();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
    return api;
}));
