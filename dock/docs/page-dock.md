# PageDock 接入说明

对应库：`dock/page-dock.user.js` v1.3.9。线上引用：

```text
// @require https://update.greasyfork.org/scripts/600709/PageDock.js
```

不要使用带版本号的地址。那个地址是某一版的永久快照，库更新后不会变。

## 使用者

1. 安装并启用 `dock/page-dock.user.js`。
2. 安装已经接入的脚本。当前是番号扫描、番号库、Missav / Jable 字幕。
3. 页面右下角出现九宫格。点开后，每一行左边是功能名，右边是脚本开关。
4. 拖九宫格可以移动，位置记在 `page-dock-pos-v1`。

## 一行里的两个控件

| 控件 | 行为 |
|---|---|
| 左边名字 | 打开或关闭该脚本自己的面板，随后菜单自动收起。脚本停用时名字变灰，点了没有反应 |
| 右边开关 | 启用或停用整个脚本，菜单保持展开，方便连续切换几个脚本。打开它不会顺便打开面板 |

菜单打开时，按 Esc 或点页面其它地方也会收起菜单。

脚本自己的关闭按钮、Esc、点击空白或其它内部路径关掉面板时，都必须调用 `setActive(id, false)`。只在 `onActive(false)` 里同步是不够的，因为那些路径不会经过悬浮坞。脚本停用时调用 `setChecked(id, false)`。

已接入的同步点：

| 脚本 | 面板状态变化时 |
|---|---|
| 字幕 v6.4 | 所有关闭路径集中到 `closePanel()`。兼容 iOS Userscripts 的 `GM.addStyle`；移动端时间点用底部横向条，面板宽度与字幕字号按屏宽自适应；字号/垂直/横向三项记忆 |
| 番号库 v3.7.19 | `PanelStore.set` 发现 `visible` 变化时同步 |
| 扫描 v1.5.97 | 打开、关闭按钮、Esc 和原浮钮切换时同步。扫描数量通过 `setBadge` 显示在「扫描」旁边 |

## 接入步骤

1. 在脚本头增加上面的 `@require`。需要读写页面上的 `PageDock` 时，同时保留 `@grant unsafeWindow`。
2. 检测到 `PageDock` 后调用 `mount()`，再 `register()`。没有悬浮坞时保留原来的按钮。
3. 有悬浮坞时隐藏自己的悬浮按钮。面板仍由本脚本创建。
4. 停用状态由接入脚本自己保存。刷新页面后，用保存的状态作为 `enabled` 传给 `register()`。
5. 面板每一次打开或关闭都调用 `setActive(id, true/false)`。不要只在悬浮坞回调里更新。
6. 接入完成后，把脚本移入 `dock/`，并在根 `README.md` 的 dock 表登记。

页面上已有实例时，后加载的副本不会再创建一个图标。各脚本的 `register()` 都进同一个菜单。

## 脚本管理器差异（iOS）

接入脚本如果直接用 `GM_addStyle`，在 iOS Safari 的 Userscripts 扩展上会抛 `ReferenceError` 并中断整个脚本：该扩展只注册 `GM.addStyle`，不提供 `GM_addStyle`（对照 quoid/userscripts 的 `src/ext/content-scripts/api.js` 导出表与 `entry-userscripts.js` 的 `@grant` 映射）。请求同理，老名字 `GM_xmlhttpRequest` 与 `GM.xmlHttpRequest` 都可用，但不能假定页面一定注入了哪一个。

写兼容层时注意两点：

- 不要声明名为 `GM` 或 `GM_xmlhttpRequest` 的局部变量，否则会遮蔽管理器注入的同名 API，形成自递归。
- 全部实现都取不到时要有回退：样式自己插 `<style>`，请求回退到页面 `XMLHttpRequest`，别让整段脚本因为一个 API 缺失而静默死掉。

## 登记

```javascript
const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
const dock = page.PageDock || (typeof PageDock !== 'undefined' ? PageDock : null);
if (!dock) return;

dock.mount();
dock.register({
    id: 'my-tool',
    label: '工具',
    title: '打开或关闭工具面板',
    enabled: scriptEnabled,
    active: panelIsOpen,
    onActive(active) {
        if (!scriptEnabled) return;
        active ? openPanel() : closePanel();
    },
    onToggle(enabled) {
        setScriptEnabled(enabled);
    },
    onClick() {
        if (!scriptEnabled) return;
        openPanel();
    }
});
```

`id` 和 `onClick` 必填。同一 `id` 再次登记会覆盖旧项。`register()` 返回取消登记的函数。

脚本内部关闭面板时：

```javascript
function closePanel() {
    panel.hidden = true;
    dock.setActive('my-tool', false);
}
```

打开面板的内部路径同样调用 `dock.setActive('my-tool', true)`。

## API

| 方法 | 作用 |
|---|---|
| `mount()` | 创建图标和菜单。重复调用不会创建第二个 |
| `register(item)` | 登记或覆盖一项 |
| `unregister(id)` | 移除一项。没有登记项时图标隐藏 |
| `setChecked(id, enabled)` | 同步右边脚本开关。传 `false` 时左边同时变为未打开 |
| `setActive(id, active)` | 同步左边面板状态 |
| `setBadge(id, text)` | 设置或清空名字旁的短标记 |
| `close()` | 关闭悬浮坞菜单，不关闭各脚本面板。v1.3.9 起点左边名字后菜单会自动收起，接入脚本一般不需要再调用 |

`setChecked`、`setActive` 和 `setBadge` 只更新已有行，不会重建菜单。`setBadge` 传入的值与当前相同时直接返回，接入脚本每次重扫都可以放心调用。只有 `register` 和 `unregister` 会重建菜单；重建时键盘焦点会放回同一个控件，所以接入脚本可以在开关回调里安全回写状态或重新登记。

## 挂载位置与层级

- 宿主 `#page-dock` 挂在 `<html>` 下、`<body>` 之前，`z-index` 为 2147483647。
- 不放进 `<body>`：接入脚本锁滚动时会把 `body` 设为 `position: fixed`（扫描大窗就是这样），`body` 随之成为层叠上下文，放在里面的悬浮坞会被压到挂在 `<html>` 下的 `#jcs-host` 下面。
- 放在 `<body>` 之前：同为 2147483647 的元素（番号库灯箱、字幕提示）按文档顺序仍然盖在悬浮坞上面。
- 监听 `document.body` 的 `MutationObserver` 收不到悬浮坞菜单的变化。接入脚本查找悬浮坞请用 `document.getElementById('page-dock')`，不要假定它在 `body` 里。

## 触屏与键盘

- 粗指针（`pointer: coarse`）下，每行、名字按钮和右边开关的热区为 44px；浮钮视觉仍是 36px，外沿多出 4px 透明热区。
- 用 Enter 或空格打开菜单时，焦点进入第一项；Esc 收起菜单并把焦点还给浮钮，这次按键不再传给页面上其它的 Esc 处理。菜单没打开时 Esc 照常交给页面。
- 拖动只在按住浮钮期间往 `document` 上挂 move / end 监听，松手即移除。窗口缩放后按记住的位置（没拖过就是右下角默认位置）重新夹进视口。
- 位置存在本站 `localStorage` 的 `page-dock-pos-v1`；存储不可写时只在本次会话内记住。
