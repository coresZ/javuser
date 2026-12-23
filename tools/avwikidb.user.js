// ==UserScript==
// @name         AVWikiDB 共演跳转 + 收藏面板
// @namespace    https://avwikidb.com/
// @version      2.0
// @description  在女优名字旁添加图标，鼠标悬停即可选择男优查看共演页面；支持收藏女优/男优，可拖动面板
// @author       cores
// @match        https://avwikidb.com/actor*
// @match        https://avwikidb.com/work*
// @match        https://avwikidb.com/en/actor*
// @match        https://avwikidb.com/en/work*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  // ========== 内置男优列表 ==========
  const MALE_ACTORS = [
    { id: '2409', name: '結城結弦' },
    { id: '698',  name: '森林原人' },
  ];
  // ==================================

  const STORAGE_KEY = 'avwiki_favorites_v1';
  const POS_KEY = 'avwiki_fav_btn_pos';

  // ---------- 图标层级修复 ----------
  // AVWikiDB 的卡片链接使用了 Bootstrap 的 .stretched-link：
  // 它的 ::after 是绝对定位且 z-index: 1，会铺满整张卡片并盖住名字旁的图标，
  // 导致图标收不到 mouseenter / click。
  // 只给图标自身提升层叠顺序即可；不能给 .avw-name-wrapper 加定位，
  // 否则 ::after 的覆盖范围会缩小到 wrapper，整张卡片就点不了了。
  const LAYER_FIX_STYLE_ID = 'avw-layer-fix';

  function injectLayerFix() {
    if (document.getElementById(LAYER_FIX_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = LAYER_FIX_STYLE_ID;
    style.textContent = `
      .avw-with-icon,
      .avw-fav-star {
        position: relative;
        z-index: 2;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  // ---------- 收藏数据管理 ----------
  function loadFavorites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveFavorites(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function isFavorited(id) {
    return loadFavorites().some(f => f.id === String(id));
  }

  function toggleFavorite(id, name) {
    const list = loadFavorites();
    const idx = list.findIndex(f => f.id === String(id));
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.unshift({ id: String(id), name: name || `ID:${id}`, time: Date.now() });
      added = true;
    }
    saveFavorites(list);
    showToast(added ? `已收藏：${name}` : `已取消收藏：${name}`);
    return added;
  }

  function removeFavorite(id) {
    const list = loadFavorites().filter(f => f.id !== String(id));
    saveFavorites(list);
  }

  // ---------- Toast 提示 ----------
  function showToast(msg) {
    const old = document.querySelector('.avw-toast');
    if (old) old.remove();

    const { bg, text, border } = getThemeColors();
    const toast = document.createElement('div');
    toast.className = 'avw-toast';
    toast.textContent = msg;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: ${bg};
      color: ${text};
      border: 1px solid ${border};
      border-radius: 8px;
      padding: 10px 18px;
      font-size: 14px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.25);
      z-index: 100000;
      opacity: 0;
      transition: opacity 0.25s;
      pointer-events: none;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.style.opacity = '1');
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 1800);
  }

  // ---------- 图标 SVG ----------
  const ICON_SVG = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"
         style="display:block; pointer-events:none;">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>`;

  const STAR_SVG = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
         style="display:block; pointer-events:none;">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>`;

  const STAR_FILLED_SVG = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"
         stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
         style="display:block; pointer-events:none;">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>`;

  // ---------- 主题检测 ----------
  function getThemeColors() {
    const style = getComputedStyle(document.body);
    const bg = style.backgroundColor || '#fff';
    const text = style.color || '#111';
    const rgb = bg.match(/\d+/g);
    const isDark = rgb
      ? (rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114) < 128
      : false;
    return {
      bg,
      text,
      isDark,
      hoverBg: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
      border: 'rgba(128,128,128,0.3)',
      starActive: isDark ? '#fbbf24' : '#f59e0b',
    };
  }

  // ---------- 共演菜单相关 ----------
  let currentMenu = null;
  let hideTimer = null;

  function extractActressId(str) {
    const m = (str || '').match(/\/actor\/(\d+)(?:\/|$|\?)/);
    return m ? m[1] : null;
  }

  function clearHideTimer() {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  }

  function hideMenu() {
    clearHideTimer();
    if (currentMenu) {
      currentMenu.remove();
      currentMenu = null;
    }
  }

  function scheduleHide() {
    clearHideTimer();
    hideTimer = setTimeout(hideMenu, 280);
  }

  function createIcon(actressId, relatedLink) {
    const icon = document.createElement('span');
    icon.className = 'avw-with-icon';
    icon.innerHTML = ICON_SVG;
    icon.title = MALE_ACTORS.length === 1
      ? `查看与 ${MALE_ACTORS[0].name} 的共演`
      : '选择男优查看共演';

    icon.style.cssText = `
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-left: 5px;
      padding: 3px 4px;
      cursor: pointer;
      opacity: 0.8;
      border-radius: 4px;
      line-height: 1;
      user-select: none;
      vertical-align: middle;
      flex-shrink: 0;
    `;

    const preventLink = (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      if (relatedLink) {
        const originalHref = relatedLink.getAttribute('href');
        relatedLink.removeAttribute('href');
        relatedLink.style.pointerEvents = 'none';
        setTimeout(() => {
          if (relatedLink && originalHref) {
            relatedLink.setAttribute('href', originalHref);
            relatedLink.style.pointerEvents = '';
          }
        }, 400);
      }
    };

    icon.addEventListener('mousedown', preventLink, true);
    icon.addEventListener('click', preventLink, true);

    icon.addEventListener('mouseenter', (e) => {
      clearHideTimer();
      showMenu(e, actressId, icon);
    });

    icon.addEventListener('mouseleave', () => scheduleHide());
    icon.addEventListener('mouseenter', () => icon.style.opacity = '1');
    icon.addEventListener('mouseleave', () => icon.style.opacity = '0.8');

    return icon;
  }

  function showMenu(e, actressId, iconEl) {
    if (currentMenu && currentMenu.dataset.actressId === actressId) {
      clearHideTimer();
      return;
    }

    hideMenu();

    const { bg, text, hoverBg } = getThemeColors();

    const menu = document.createElement('div');
    menu.className = 'avw-male-menu';
    menu.dataset.actressId = actressId;
    menu.style.cssText = `
      position: fixed; z-index: 99999;
      background: ${bg}; color: ${text};
      border: 1px solid rgba(128,128,128,0.3);
      border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.2);
      padding: 4px 0; min-width: 150px; font-size: 13px;
    `;

    MALE_ACTORS.forEach(m => {
      const item = document.createElement('div');
      item.textContent = m.name;
      item.style.cssText = `padding: 8px 14px; cursor: pointer; white-space: nowrap;`;
      item.onmouseenter = () => item.style.background = hoverBg;
      item.onmouseleave = () => item.style.background = 'transparent';
      item.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        window.open(
          `https://avwikidb.com/actor/${actressId}/with/${m.id}/`,
          '_blank',
          'noopener,noreferrer'
        );
        hideMenu();
      };
      menu.appendChild(item);
    });

    menu.addEventListener('mouseenter', clearHideTimer);
    menu.addEventListener('mouseleave', scheduleHide);

    document.body.appendChild(menu);
    currentMenu = menu;

    const rect = iconEl.getBoundingClientRect();
    menu.style.left = Math.min(rect.left, window.innerWidth - 170) + 'px';
    menu.style.top = (rect.bottom + 4) + 'px';
  }

  // ---------- 收藏星标 ----------
  function createStarIcon(id, name) {
    const star = document.createElement('span');
    star.className = 'avw-fav-star';
    star.dataset.id = id;

    const updateStar = () => {
      const active = isFavorited(id);
      star.innerHTML = active ? STAR_FILLED_SVG : STAR_SVG;
      star.title = active ? '取消收藏' : '收藏';
      const { starActive } = getThemeColors();
      star.style.color = active ? starActive : '';
      star.style.opacity = active ? '1' : '0.7';
    };

    updateStar();

    star.style.cssText = `
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-left: 4px;
      padding: 3px 4px;
      cursor: pointer;
      border-radius: 4px;
      line-height: 1;
      user-select: none;
      vertical-align: middle;
      flex-shrink: 0;
      transition: opacity 0.15s, color 0.15s;
    `;

    star.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      toggleFavorite(id, name);
      updateStar();
      document.querySelectorAll(`.avw-fav-star[data-id="${id}"]`).forEach(el => {
        if (el !== star) {
          const active = isFavorited(id);
          el.innerHTML = active ? STAR_FILLED_SVG : STAR_SVG;
          el.title = active ? '取消收藏' : '收藏';
          el.style.color = active ? getThemeColors().starActive : '';
          el.style.opacity = active ? '1' : '0.7';
        }
      });
      if (document.querySelector('.avw-fav-panel')) {
        renderFavPanel();
      }
    });

    star.addEventListener('mouseenter', () => star.style.opacity = '1');
    star.addEventListener('mouseleave', () => {
      star.style.opacity = isFavorited(id) ? '1' : '0.7';
    });

    return star;
  }

  // ---------- 收藏面板 ----------
  let favPanel = null;

  function closeFavPanel() {
    if (favPanel) {
      favPanel.remove();
      favPanel = null;
    }
  }

  function renderFavPanel() {
    closeFavPanel();

    const { bg, text, hoverBg, border, isDark } = getThemeColors();
    const list = loadFavorites();
    const btn = document.querySelector('.avw-fav-float');
    const btnRect = btn ? btn.getBoundingClientRect() : { left: 20, bottom: 24, width: 90 };

    const panel = document.createElement('div');
    panel.className = 'avw-fav-panel';
    panel.style.cssText = `
      position: fixed;
      width: 300px;
      max-height: 460px;
      background: ${bg};
      color: ${text};
      border: 1px solid ${border};
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(0,0,0,0.28);
      z-index: 99998;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      font-size: 13px;
    `;

    // 根据按钮位置决定面板在左还是右
    const spaceRight = window.innerWidth - (btnRect.left + btnRect.width);
    if (spaceRight > 320) {
      panel.style.left = (btnRect.left + btnRect.width + 10) + 'px';
    } else {
      panel.style.left = Math.max(10, btnRect.left - 310) + 'px';
    }
    panel.style.bottom = Math.max(20, window.innerHeight - btnRect.bottom) + 'px';

    // 标题栏
    const header = document.createElement('div');
    header.style.cssText = `
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      border-bottom: 1px solid ${border};
      font-weight: 600;
      flex-shrink: 0;
    `;
    header.innerHTML = `<span>我的收藏 (${list.length})</span>`;

    const closeBtn = document.createElement('span');
    closeBtn.textContent = '×';
    closeBtn.style.cssText = `
      cursor: pointer;
      font-size: 22px;
      line-height: 1;
      opacity: 0.55;
      padding: 0 4px;
    `;
    closeBtn.onmouseenter = () => closeBtn.style.opacity = '1';
    closeBtn.onmouseleave = () => closeBtn.style.opacity = '0.55';
    closeBtn.onclick = closeFavPanel;
    header.appendChild(closeBtn);
    panel.appendChild(header);

    // 列表
    const body = document.createElement('div');
    body.style.cssText = `overflow-y: auto; flex: 1; padding: 6px 0;`;

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.innerHTML = `
        <div style="padding: 28px 16px; text-align: center; opacity: 0.5; line-height: 1.6;">
          暂无收藏<br>
          <span style="font-size:12px;">点击名字旁的 ★ 即可收藏</span>
        </div>`;
      body.appendChild(empty);
    } else {
      list.forEach(item => {
        const row = document.createElement('div');
        row.style.cssText = `
          display: flex;
          align-items: center;
          padding: 9px 12px;
          cursor: pointer;
          gap: 8px;
        `;
        row.onmouseenter = () => row.style.background = hoverBg;
        row.onmouseleave = () => row.style.background = 'transparent';

        const nameSpan = document.createElement('span');
        nameSpan.textContent = item.name;
        nameSpan.style.cssText = `
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        `;
        nameSpan.onclick = () => {
          window.open(`https://avwikidb.com/actor/${item.id}/`, '_blank', 'noopener,noreferrer');
        };

        const delBtn = document.createElement('span');
        delBtn.textContent = '删除';
        delBtn.style.cssText = `
          font-size: 12px;
          opacity: 0.5;
          padding: 2px 7px;
          border-radius: 4px;
          flex-shrink: 0;
        `;
        delBtn.onmouseenter = () => {
          delBtn.style.opacity = '1';
          delBtn.style.background = isDark ? 'rgba(255,80,80,0.2)' : 'rgba(220,50,50,0.1)';
        };
        delBtn.onmouseleave = () => {
          delBtn.style.opacity = '0.5';
          delBtn.style.background = 'transparent';
        };
        delBtn.onclick = (e) => {
          e.stopPropagation();
          removeFavorite(item.id);
          showToast(`已删除：${item.name}`);
          document.querySelectorAll(`.avw-fav-star[data-id="${item.id}"]`).forEach(el => {
            el.innerHTML = STAR_SVG;
            el.title = '收藏';
            el.style.color = '';
            el.style.opacity = '0.7';
          });
          renderFavPanel();
        };

        row.appendChild(nameSpan);
        row.appendChild(delBtn);
        body.appendChild(row);
      });
    }

    panel.appendChild(body);
    document.body.appendChild(panel);
    favPanel = panel;
  }

  // ---------- 可拖动的左侧浮动按钮 ----------
  function createFloatButton() {
    if (document.querySelector('.avw-fav-float')) return;

    const { bg, border, starActive } = getThemeColors();

    // 读取上次位置
    let savedPos = null;
    try {
      savedPos = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
    } catch {}

    const btn = document.createElement('div');
    btn.className = 'avw-fav-float';
    btn.title = '打开收藏面板（可拖动）';
    btn.innerHTML = `
      <span style="display:flex;align-items:center;gap:6px;pointer-events:none;">
        ${STAR_FILLED_SVG}
        <span style="font-size:13px;font-weight:500;">收藏</span>
      </span>
    `;
    btn.style.cssText = `
      position: fixed;
      height: 42px;
      padding: 0 14px;
      border-radius: 21px;
      background: ${bg};
      color: ${starActive};
      border: 1px solid ${border};
      box-shadow: 0 4px 16px rgba(0,0,0,0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      z-index: 99997;
      user-select: none;
      transition: box-shadow 0.15s;
    `;

    // 默认靠左贴边
    if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
      btn.style.left = savedPos.left + 'px';
      btn.style.top = savedPos.top + 'px';
      btn.style.bottom = 'auto';
      btn.style.right = 'auto';
    } else {
      btn.style.left = '12px';
      btn.style.bottom = '24px';
      btn.style.right = 'auto';
      btn.style.top = 'auto';
    }

    // ---------- 拖动逻辑 ----------
    let isDragging = false;
    let hasMoved = false;
    let startX, startY, startLeft, startTop;

    btn.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      hasMoved = false;
      btn.style.cursor = 'grabbing';

      const rect = btn.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      startLeft = rect.left;
      startTop = rect.top;

      // 转成 left/top 定位，方便拖动
      btn.style.left = startLeft + 'px';
      btn.style.top = startTop + 'px';
      btn.style.bottom = 'auto';
      btn.style.right = 'auto';

      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasMoved = true;
      }

      let newLeft = startLeft + dx;
      let newTop = startTop + dy;

      // 限制在可视区域内
      const maxLeft = window.innerWidth - btn.offsetWidth - 4;
      const maxTop = window.innerHeight - btn.offsetHeight - 4;
      newLeft = Math.max(4, Math.min(newLeft, maxLeft));
      newTop = Math.max(4, Math.min(newTop, maxTop));

      btn.style.left = newLeft + 'px';
      btn.style.top = newTop + 'px';
    });

    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      btn.style.cursor = 'grab';

      // 保存位置
      const rect = btn.getBoundingClientRect();
      localStorage.setItem(POS_KEY, JSON.stringify({
        left: rect.left,
        top: rect.top
      }));

      // 如果几乎没移动，则视为点击，打开/关闭面板
      if (!hasMoved) {
        if (favPanel) {
          closeFavPanel();
        } else {
          renderFavPanel();
        }
      }
    });

    // 防止拖动时选中文字
    btn.addEventListener('dragstart', (e) => e.preventDefault());

    document.body.appendChild(btn);
  }

  // ---------- 处理链接和详情页 ----------
  function processLink(a) {
    if (a.dataset.avwProcessed) return;
    if (a.classList.contains('avw-with-icon') || a.classList.contains('avw-fav-star')) return;

    const href = a.getAttribute('href') || '';
    if (!/\/actor\/\d+/.test(href) || href.includes('/with/')) return;

    const id = extractActressId(href);
    if (!id) return;

    if (a.parentElement?.classList?.contains('avw-name-wrapper')) {
      a.dataset.avwProcessed = '1';
      return;
    }

    a.dataset.avwProcessed = '1';

    const wrapper = document.createElement('span');
    wrapper.className = 'avw-name-wrapper';
    wrapper.style.cssText = 'display: inline-flex; align-items: center; vertical-align: middle;';

    a.parentNode.insertBefore(wrapper, a);
    wrapper.appendChild(a);

    const icon = createIcon(id, a);
    wrapper.appendChild(icon);

    const name = a.textContent.trim();
    const star = createStarIcon(id, name);
    wrapper.appendChild(star);
  }

  function processDetailPage() {
    const id = extractActressId(location.pathname);
    if (!id) return;

    const h1 = document.querySelector('h1');
    if (!h1) return;

    if (!h1.querySelector('.avw-with-icon')) {
      h1.appendChild(createIcon(id, null));
    }

    if (!h1.querySelector('.avw-fav-star')) {
      let name = h1.childNodes[0]?.textContent?.trim() || h1.textContent.trim();
      name = name.replace(/\s+/g, ' ').trim();
      h1.appendChild(createStarIcon(id, name));
    }
  }

  function run() {
    injectLayerFix();
    processDetailPage();
    document.querySelectorAll('a[href*="/actor/"]').forEach(processLink);
    createFloatButton();
  }

  // 执行
  run();
  setTimeout(run, 800);
  setTimeout(run, 2000);

  // 监听动态加载
  new MutationObserver(() => {
    document.querySelectorAll('a[href*="/actor/"]').forEach(processLink);
    processDetailPage();
  }).observe(document.body, { childList: true, subtree: true });

  // 点击页面其他地方关闭面板
  document.addEventListener('click', (e) => {
    if (favPanel && !favPanel.contains(e.target) && !e.target.closest('.avw-fav-float')) {
      closeFavPanel();
    }
  });
})();
