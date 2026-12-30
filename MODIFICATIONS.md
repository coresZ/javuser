# MODIFICATIONS

> 本仓库唯一的修改记录文件（**单文件制**）。修改任何文件前先完整读取本文件，找到对应目录小节并遵守其中的规则、验证基线与已知取舍；修改完成后**必须回填同一小节**（功能 → 修改内容 → 涉及文件与位置）。**禁止**新建子目录级 `MODIFICATIONS.md`。

## 目录索引

| 小节 | 覆盖范围 |
|---|---|
| 一 | 仓库根目录（历史记录：2026-10-17 之前的根目录脚本改动） |
| 二 | dock/（悬浮坞脚本与文档） |
| 三 | 18mh/（18dm 小说下载器） |
| 四 | dock/docs/jav-code-scanner/（JCS 文档域） |
| 五 | dock/docs/enhanced-media-helper/（EMH 文档域） |
| 六 | dock/docs/integration/（跨脚本协议文档域） |
| 七 | docs/superpowers/（设计 spec） |
| 八 | .opencode/skills/（项目级 skills） |
| 九 | websiteTool/（网页对象工具库） |

---

## 全仓库项目约束

- 本仓库是**纯用户脚本仓库**：无 `package.json`、无构建产物、无 `dist/`。版本号只体现在脚本元数据的 `@version` 与文件内等价常量（`STYLE_VER` / `SCRIPT_VER` / `EMH_API.version`）。
- 每个脚本的版本号可能有多处，**必须同步**：JCS 是 `@version` + `STYLE_VER` + `SCRIPT_VER`；EMH 是 `@version` + `EMH_API.version`。
- 用户脚本文件名含空格与 `&`（如 `jable & miss.user.js`），shell 操作一律加引号。
- 编码统一 UTF-8 **无 BOM**，LF 换行。
- 禁止自动提交：除非用户明确要求「提交」「commit」「push」，不得执行 `git commit` / `git push` / `git merge` / `git branch -d`。
- 改代码必须同一轮更新受影响文档（用户向与开发向），不得留下已知过时的描述。

---

## 一、仓库根目录（历史记录：2026-10-17 之前的根目录脚本改动）

### 2026-10-23 · MODIFICATIONS.md 合并为单文件制

**功能**：把分散在 7 个子目录的修改记录合并到仓库根 `MODIFICATIONS.md`，改为按目录分节的单文件制，与全局 `AGENTS.md` 的约束一致。

**问题**：合并前仓库有 8 份 `MODIFICATIONS.md`（根 + 7 个子目录，合计 1602 行）。全局 `~/.config/opencode/AGENTS.md` 要求「每个项目只在仓库根目录维护一份，禁止新建子目录级」，两者直接冲突；且子文件各自带一份重复的「本目录协议」说明，新增目录时容易漏建。

**修改内容**：
- 根 `MODIFICATIONS.md` 重组为「目录索引 + 全仓库项目约束 + 八个小节」，按目录归集：
  - 一、仓库根目录
  - 二、`dock/`
  - 三、`18mh/`
  - 四、`dock/docs/jav-code-scanner/`
  - 五、`dock/docs/enhanced-media-helper/`
  - 六、`dock/docs/integration/`
  - 七、`docs/superpowers/`
  - 八、`.opencode/skills/`
- 删除 7 份子目录 `MODIFICATIONS.md`。原 `## ` 条目统一降为 `### `，避免与目录小节平级。
- **内容零丢失**：合并后 123 条记录与原 8 份合计条目数一致；字符数 57574 → 57712（差值 138 来自新增的标题、索引表、约束与分隔线）。
- 新增「全仓库项目约束」一节，收敛共性规则：纯用户脚本仓库（无 `package.json` / `dist/`）、多版本号必须同步、文件名含空格与 `&` 需加引号、UTF-8 无 BOM / LF。
- 根 `AGENTS.md` 重写：`MODIFICATIONS.md` 协议改为单文件制并附小节划分表；纳入全局的三节（滚动条规范、排查纪律、交付纪律）；版本号约束补「多处必须同步」与「本仓库无构建产物」。
- 修正 4 处指向已删除子文件的活引用：
  - `dock/docs/jav-code-scanner/README.md`：改码流程与文件地图两处指向根文件「四、」小节。
  - `README.md`：文档地图改为指向根 `MODIFICATIONS.md`；开发工作流同步措辞。

**验证**：`Get-ChildItem -Recurse -Filter MODIFICATIONS.md` 返回 1 个；全仓库 grep 已无指向子文件的活引用（仅剩本文件内部 3 处历史条目按新协议保留）。合并前后条目数 123 = 123，字符数差 138（纯新增结构）。

**涉及文件与位置**：
- `MODIFICATIONS.md`：整体重组（原 8 份合并）
- `AGENTS.md`：全文件重写
- `README.md`：文档地图表、开发工作流
- `dock/docs/jav-code-scanner/README.md`：改码流程、文件地图表
- 已删除：`18mh/MODIFICATIONS.md`、`dock/MODIFICATIONS.md`、`dock/docs/jav-code-scanner/MODIFICATIONS.md`、`dock/docs/enhanced-media-helper/MODIFICATIONS.md`、`dock/docs/integration/MODIFICATIONS.md`、`docs/superpowers/MODIFICATIONS.md`、`.opencode/skills/MODIFICATIONS.md`

### 项目约束

- 根目录独立油猴脚本各自维护 `@version`。行为变化必须递增版本，并同步本文件。
- `jable & miss.user.js` 不接入 JCS / EMH。字幕层用 DOM overlay，不依赖站点播放器字幕轨。
- 字幕位置写入 `localStorage`：`msv-subtitle-pos-v1`（字幕 `bottom` / `x`），`msv-dock-pos-v1`（控制台坐标）。

### 2026-10-17 · 字幕控制台重写与横向位置

**功能**：重写 Missav / Jable 字幕控制台样式，并支持横向调节字幕位置。

**修改内容**：
- `@version` 5.3 → 5.4。
- 控制台改为可拖动 dock：标题栏与 CC 都可拖，位置写入 `msv-dock-pos-v1`，窗口缩放时夹在视口内。
- 主界面增加「横向」滑杆（0%–100%，默认 50%）。字幕层 `left` 跟随 `STATE.x`，与垂直位置一并写入 `msv-subtitle-pos-v1`。
- 去掉失效的垂直加减按钮绑定。搜索、开关、时间偏移、本地下载逻辑不变。

**涉及文件与位置**：
- `jable & miss.user.js`：`@version`、`STATE` / `savePos`、`GM_addStyle`、`Renderer.forceDomSubtitleLayer`、`UIBuilder.build`
- `README.md`：根目录脚本表补上 `jable & miss.user.js` v5.4

### 2026-10-17 · 隐藏控制台改为收成小图标

**功能**：点「收成小图标」不再把入口藏没，只把面板收成可再打开的 CC 小圆点。

**修改内容**：
- `@version` 5.4 → 5.5。
- `#msv-dock.is-mini` 强制隐藏面板，CC 缩成 28px 半透明圆点。再点 CC 去掉 `is-mini` 并打开面板。

**涉及文件与位置**：
- `jable & miss.user.js`：`GM_addStyle`、`#msv-hide-fab` 文案与点击、`#msv-fab` 点击

### 2026-10-17 · 打开面板时小图标保持不动

**功能**：点 CC 只弹出面板，小图标位置不跳。

**修改内容**：
- `@version` 5.5 → 5.6。
- dock 尺寸固定为图标大小。面板 `position: absolute; right: 0; bottom: 44px`，从图标上方弹出，不再把图标顶走。
- 拖动夹取改用 dock 的图标尺寸，不再用面板撑开后的外框。

**涉及文件与位置**：
- `jable & miss.user.js`：`#msv-dock` / `#msv-fab` / `#msv-panel` 样式，`clampDock`，打开与收起时不再重排 dock

### 2026-10-17 · CC 图标尺寸固定

**功能**：收起面板时图标大小不再变化。

**修改内容**：
- `@version` 5.6 → 5.7。
- 去掉 `.is-mini` 把 dock / CC 缩到 28px 的样式。收起只隐藏面板，图标保持 36px。

**涉及文件与位置**：
- `jable & miss.user.js`：`#msv-dock.is-mini` 样式

### 2026-10-17 · CC 图标去掉描边

**功能**：CC 图标不再显示边框。

**修改内容**：
- `@version` 5.7 → 5.8。
- `#msv-fab` 边框设为 0；`.ok` 只改文字颜色，不再加边框。

**涉及文件与位置**：
- `jable & miss.user.js`：`#msv-fab` / `#msv-fab.ok`

### 2026-10-17 · 页面悬浮坞

**功能**：各脚本的悬浮图标可以登记进同一个可拖动入口。

**修改内容**：
- 新建 `page-dock.user.js` v1.0.0。`document-start` 挂 `PageDock.register / unregister / setBadge / close`。无登记项时入口隐藏。位置写入 `page-dock-pos-v1`。
- 字幕脚本 v5.8 → v5.9。检测到 `PageDock` 时隐藏自己的 CC，登记「字幕」；没有悬浮坞时仍用原来的 CC。

**涉及文件与位置**：
- `page-dock.user.js`：新建
- `jable & miss.user.js`：`openPanel`、`PageDock.register`
- `README.md`：根目录脚本表

### 2026-10-17 · 番号库收进悬浮坞

**功能**：EMH 番号库入口在有悬浮坞时不再单独漂按钮。

**修改内容**：
- `Enhanced_Media_Helper.js` 3.7.5 → 3.7.6。详见 `docs/enhanced-media-helper/MODIFICATIONS.md`。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：`createToggleButton`
- `README.md`：版本表

### 2026-10-17 · 字幕 CC 真正收进悬浮坞

**功能**：有 `PageDock` 时 CC 不再和悬浮坞同时出现。

**修改内容**：
- 字幕脚本 5.9 → 5.10。
- `#msv-fab { display: flex }` 会盖掉 `hidden`。改为加 `is-docked`，用 `display: none !important` 隐藏。
- 登记失败时每 250ms 重试，最多约 5 秒，避免悬浮坞晚挂载时 CC 漏出来。

**涉及文件与位置**：
- `jable & miss.user.js`：`#msv-fab.is-docked`、`joinPageDock`

### 2026-10-17 · 字幕就绪不再把 CC 放回页面

**功能**：字幕加载成功后，已收进悬浮坞的 CC 不再重新出现。

**修改内容**：
- 字幕脚本 5.10 → 5.11。
- 两处 `fab.className = 'ok'` 改为 `classList.add('ok')`，避免清掉 `is-docked`。

**涉及文件与位置**：
- `jable & miss.user.js`：`Engine.dl`、本地字幕加载

### 2026-10-17 · 悬浮坞改成直接可见的文字条

**功能**：不再用抽象九宫格打开菜单。登记项直接显示成可点击的文字按钮。

**修改内容**：
- `page-dock.user.js` 1.0.0 → 1.1.0。
- 去掉九宫格和弹出菜单。条上直接是「字幕」「番号库」这类名字，点名字打开对应面板。空白处仍可拖动整条。
- `PageDock.register / setBadge / close` 接口保留。`close` 现在没有菜单可关。

**涉及文件与位置**：
- `page-dock.user.js`：`renderMenu`、样式、拖动绑定

### 2026-10-17 · 悬浮坞恢复图标菜单并提高完成度

**功能**：撤回直接摊开的文字条，恢复「小图标点开菜单」。

**修改内容**：
- `page-dock.user.js` 1.1.0 → 1.2.0。
- 图标改为三道长短线，不再用九宫格圆点。36px、无描边，打开时只加深底色。
- 菜单从图标旁边弹出，项里有首字标记和名字。点空白或点一项后关闭。`close()` 重新可用。

**涉及文件与位置**：
- `page-dock.user.js`：样式、`setOpen`、`renderMenu`
- `README.md`：版本表

### 2026-10-17 · 悬浮坞里的字幕入口改回 CC

**功能**：收进悬浮坞后，菜单项叫 CC，点开后面板出现在悬浮坞旁边。

**修改内容**：
- 字幕脚本 5.11 → 5.12。
- 登记名从「字幕」改为「CC」。
- 从悬浮坞打开时，把字幕面板锚点移到 `#page-dock` 的位置，避免面板还停在已经隐藏的旧 CC 坐标上。

**涉及文件与位置**：
- `jable & miss.user.js`：`openPanel`、`PageDock.register`

### 2026-10-17 · 悬浮坞图标改回九宫格

**功能**：入口图标恢复为原来的九个圆点。

**修改内容**：
- `page-dock.user.js` 1.2.0 → 1.2.1。
- 图标 SVG 从三道线改回 3×3 圆点。菜单、拖动和登记接口不变。

**涉及文件与位置**：
- `page-dock.user.js`：`#page-dock-fab` 的 SVG

### 2026-10-17 · 悬浮坞改为可 @require 的库

**功能**：悬浮坞不再作为全站独立脚本自动出现，改由引用它的脚本导入。

**修改内容**：
- `page-dock.user.js` 1.2.1 → 1.3.0。去掉 `@match` 和自动挂载。库挂到沙箱 `window` 与 `unsafeWindow`，调用方执行 `PageDock.mount()` 后 `register`。
- 样式改为自建 `<style id="page-dock-style">`，不再依赖 `GM_addStyle`，因此库头 `@grant none`。
- 字幕脚本 5.12 → 5.13，EMH 3.7.6 → 3.7.7。两者都 `@require file:///D:/source/javuser/page-dock.user.js`。
- 本地 file URL 只适合这台机器。发布到 Greasy Fork 后要换成库的 update URL。

**涉及文件与位置**：
- `page-dock.user.js`：库包装、`mount`
- `jable & miss.user.js`：`@require`、`PageDock.mount`
- `Enhanced_Media_Helper.js`：`@require`、`createToggleButton`

### 2026-10-17 · 多个脚本引用悬浮坞时只建一个

**功能**：字幕脚本和 EMH 都 `@require` 悬浮坞时，页面上不会出现两个图标。

**修改内容**：
- `page-dock.user.js` 1.3.0 → 1.3.1。
- 库加载时如果页面已有 `__PAGE_DOCK__`，后来的副本直接退出，不再创建第二套状态。
- 各沙箱的 `PageDock` 是转发桩，`register` 一律转到页面上的那一个实例。
- 字幕脚本和 EMH 优先读 `unsafeWindow.PageDock`。

**涉及文件与位置**：
- `page-dock.user.js`：库包装
- `jable & miss.user.js`、`Enhanced_Media_Helper.js`：`dockApi` 取值顺序

### 2026-10-17 · 悬浮坞恢复为可独立启用

**功能**：装上 `page-dock.user.js` 就能看到图标，不再依赖会让其它脚本起不来的本地 `@require`。

**修改内容**：
- `page-dock.user.js` 1.3.1 → 1.3.2。加回 `@match *://*/*` 和 `document-start` 自动 `mount()`。单例转发保留，所以独立脚本和 `@require` 副本不会画出两个图标。
- 字幕脚本 5.13 → 5.14，EMH 3.7.7 → 3.7.8。去掉本地 `file:///` 引用。检测到 `unsafeWindow.PageDock` 再登记；没有悬浮坞时保留各自原来的按钮。

**涉及文件与位置**：
- `page-dock.user.js`：元信息、`boot`
- `jable & miss.user.js`：去掉 `@require`，`joinPageDock` 每次读取页面 API
- `Enhanced_Media_Helper.js`：去掉 `@require`，`createToggleButton`

### 2026-10-17 · 接入 Greasy Fork PageDock

**功能**：字幕脚本和 EMH 引用已发布的悬浮坞库。

**修改内容**：
- 线上库为 v1.3.1：`https://update.greasyfork.org/scripts/600709/1965283/PageDock.js`。它不会自动挂载，引用方必须调用 `PageDock.mount()`。
- 字幕脚本 5.14 → 5.15，EMH 3.7.8 → 3.7.9。两者都加上该 `@require`，登记前先 `mount()`。
- 多个脚本引用时，库内 `__PAGE_DOCK__` 保证页面只有一个实例。

**涉及文件与位置**：
- `jable & miss.user.js`：元信息、`joinPageDock`
- `Enhanced_Media_Helper.js`：元信息、`createToggleButton`

### 2026-10-17 · 悬浮坞写入真实页面

**功能**：修复 UI 被建在油猴隔离文档、页面上看不到的问题。

**修改内容**：
- `page-dock.user.js` 1.3.2 → 1.3.3。元素和事件都走 `unsafeWindow.document`。
- 字幕脚本 5.16 → 5.17，EMH 3.7.10 → 3.7.11。优先使用页面上的 `PageDock`。
- 线上 Greasy Fork 仍是旧版时，必须用本文件覆盖库 600709，并让 Tampermonkey 重新拉取 `@require`。

**涉及文件与位置**：
- `page-dock.user.js`：`pageDocument`、元素创建、事件绑定

### 2026-10-17 · 改用 PageDock 新版本地址

**功能**：停止引用钉死的旧库版本。

**修改内容**：
- Greasy Fork 600709 的 v1.3.3 地址是 `1965297`。旧地址 `1965283` 永远返回 v1.3.1。
- 字幕脚本 5.17 → 5.18，EMH 3.7.11 → 3.7.12。`@require` 改为新地址。

**涉及文件与位置**：
- `jable & miss.user.js`、`Enhanced_Media_Helper.js`：`@require`

### 2026-10-17 · 悬浮坞拖动不再一卡一卡

**功能**：拖动时图标跟手，不再每帧触发布局。

**修改内容**：
- `page-dock.user.js` 1.3.3 → 1.3.4。
- 拖动中只改 `transform`，不再连续写 `left`/`top`，也不在移动中重算菜单位置。松手后一次落位。
- 去掉拖动元素上的 `backdrop-filter`，避免移动时整层重绘。

**涉及文件与位置**：
- `page-dock.user.js`：拖动处理、`#page-dock` 样式

需要重新发布到 Greasy Fork 600709。不钉版本的 `@require` 会拿到新代码，但 Tampermonkey 可能要手动更新外部库缓存。

### 2026-10-17 · 悬浮坞菜单项增加开关

**功能**：登记项可以在菜单右侧带一个开关，点开关不打开面板。

**修改内容**：
- `page-dock.user.js` 1.3.4 → 1.3.5。`register` 增加可选 `checked` 与 `onToggle`。新增 `setChecked(id, checked)`。
- 字幕脚本 5.19 → 5.20。CC 的开关控制字幕显示，并和面板里的原开关同步。

**涉及文件与位置**：
- `page-dock.user.js`：`register`、`renderMenu`、`.page-dock-switch`
- `jable & miss.user.js`：`setSubtitleVisible`、`PageDock.register`

### 2026-10-17 · 番号库开关收进悬浮坞

**功能**：悬浮坞里的番号库项可以打开和关闭面板。

**修改内容**：
- `Enhanced_Media_Helper.js` 3.7.13 → 3.7.14。详见 `docs/enhanced-media-helper/MODIFICATIONS.md`。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：`createToggleButton`

### 2026-10-17 · 悬浮坞开关改为整个脚本开关

**功能**：开关控制脚本功能，不再只控制面板或字幕显示层。

**修改内容**：
- 字幕脚本 5.20 → 5.21。开关写入 `localStorage` 的 `msv-script-enabled`。关闭后停止渲染和自动搜索，再打开才恢复。
- EMH 3.7.14 → 3.7.15。详见 `docs/enhanced-media-helper/MODIFICATIONS.md`。

**涉及文件与位置**：
- `jable & miss.user.js`：`STATE.enabled`、`setScriptEnabled`
- `Enhanced_Media_Helper.js`：`setScriptEnabled`

### 2026-10-17 · 脚本关闭后点菜单项无反应

**功能**：关闭后只能用开关重新打开，点名字不再把功能打开。

**修改内容**：
- 字幕脚本 5.21 → 5.22。`openPanel` 在 `STATE.enabled` 为假时直接返回。
- EMH 3.7.15 → 3.7.16。番号库菜单点击在 `scriptEnabled` 为假时直接返回。

**涉及文件与位置**：
- `jable & miss.user.js`：`openPanel`
- `Enhanced_Media_Helper.js`：`createToggleButton` 的 `onClick`

### 2026-10-17 · JCS 收进悬浮坞

**功能**：番号扫描入口收进悬浮坞，开关控制整个扫描脚本。

**修改内容**：
- `jav-code-scanner.user.js` 1.5.91 → 1.5.92。详见 `docs/jav-code-scanner/MODIFICATIONS.md`。

**涉及文件与位置**：
- `jav-code-scanner.user.js`：`joinPageDock`、`boot`

### 2026-10-17 · 有悬浮坞时隐藏 JCS 原浮钮

**功能**：有 PageDock 时，原来的红色扫描按钮不再出现。

**修改内容**：
- `jav-code-scanner.user.js` 1.5.92 → 1.5.93。详见 `docs/jav-code-scanner/MODIFICATIONS.md`。

**涉及文件与位置**：
- `jav-code-scanner.user.js`：`html.jcs-docked #jcs-fab`、`openScanPanel`

### 2026-10-17 · 悬浮坞左边管面板，右边管脚本

**功能**：同一行的两个控件分开。左边开关对应面板，右边开关整个脚本。

**修改内容**：
- `page-dock.user.js` 1.3.6 → 1.3.7。新增 `enabled`、`active`、`onActive`、`setActive`。脚本关闭时左边变灰且不可点。打开右边开关不会打开面板。
- 字幕 5.22 → 5.23，EMH 3.7.16 → 3.7.17，JCS 1.5.93 → 1.5.94。三个入口都按这个规则接线。

**涉及文件与位置**：
- `page-dock.user.js`：`register`、`renderMenu`
- `jable & miss.user.js`：`setPanelActive`
- `Enhanced_Media_Helper.js`：`onActive`
- `jav-code-scanner.user.js`：`setScanPanelActive`

### 2026-10-17 · 修复悬浮坞右边开关

**功能**：点右边开关不再把菜单重建掉，开关状态和点击区域稳定。

**修改内容**：
- `page-dock.user.js` 1.3.7 → 1.3.8。
- `setChecked` / `setActive` 改为更新已有行，不再 `renderMenu()`。
- 开关热区加高到 28px，轨道仍是 18px。回调里的状态回写不会拆掉正在点的按钮。

**涉及文件与位置**：
- `page-dock.user.js`：`paintItem`、`setChecked`、`.page-dock-switch`

### 2026-10-17 · 已接入悬浮坞的脚本移入 dock/

**功能**：把共用悬浮坞的脚本从仓库根目录收进同一目录。

**修改内容**：
- 新建 `dock/`，移入 `page-dock.user.js`、`jav-code-scanner.user.js`、`Enhanced_Media_Helper.js`、`jable & miss.user.js`。
- 根目录 `MODIFICATIONS.md` 保留历史记录。新的目录记录写在 `dock/MODIFICATIONS.md`。
- `tools/sync-webdev.js` 的 EMH 路径改为 `dock/Enhanced_Media_Helper.js`。
- 根 README、AGENTS、PROJECT-STATUS、JCS 使用指南中的安装路径同步改为 `dock/`。

**涉及文件与位置**：
- `dock/`：四个脚本
- `tools/sync-webdev.js`：`EMH_PATH`
- `README.md`、`AGENTS.md`、`PROJECT-STATUS.md`

### 2026-10-17 · 悬浮坞开关打开态改为灰色

**功能**：打开状态不再用绿色。

**修改内容**：
- `page-dock.user.js` 1.3.5 → 1.3.6。
- `.page-dock-switch.is-on` 背景从 `#34c759` 改为 `rgba(255,255,255,0.42)`。

**涉及文件与位置**：
- `page-dock.user.js`：`.page-dock-switch.is-on`

### 2026-10-17 · PageDock 改用不钉版本的地址

**功能**：库更新后不用再改引用脚本里的 URL。

**修改内容**：
- Greasy Fork 页面给出的 `.../600709/<版本号>/PageDock.js` 每次更新都会变，旧版本号地址永久返回旧代码。
- 不带版本号的 `https://update.greasyfork.org/scripts/600709/PageDock.js` 返回当前最新版。
- 字幕脚本 5.18 → 5.19，EMH 3.7.12 → 3.7.13。`@require` 改为这个地址。

**涉及文件与位置**：
- `jable & miss.user.js`、`Enhanced_Media_Helper.js`：`@require`

### 2026-10-17 · 悬浮坞改用本脚本加载到的实例

**功能**：避免登记写进页面上尚未挂载的空壳，导致图标不出现。

**修改内容**：
- 字幕脚本 5.15 → 5.16，EMH 3.7.9 → 3.7.10。
- `dockApi` 只取当前沙箱的 `PageDock`，不再优先读 `unsafeWindow.PageDock`。
- 登记前仍调用 `mount()`。每个引用脚本都会挂载自己的 UI；这是当前线上库 v1.3.1 的限制。

**涉及文件与位置**：
- `jable & miss.user.js`：`joinPageDock`
- `Enhanced_Media_Helper.js`：`createToggleButton`

---

## 二、dock/（悬浮坞脚本与文档）

### 项目约束

- 本目录只放已经接入 `PageDock` 的脚本：`page-dock.user.js`、`jav-code-scanner.user.js`、`Enhanced_Media_Helper.js`、`jable & miss.user.js`。
- 悬浮坞一行有两个控件：左边开关对应面板，右边开关整个脚本。脚本关闭时左边变灰，点了没有反应。
- JCS 行为变化仍要同步 `dock/docs/jav-code-scanner/`。EMH 行为变化仍要同步 `dock/docs/enhanced-media-helper/`。跨脚本桥文档在 `dock/docs/integration/`。
- 历史修改记录留在仓库根 `MODIFICATIONS.md`。2026-10-17 移入本目录之后的目录级变更写在这里。

### 2026-10-17 · 建立悬浮坞脚本目录

**功能**：已接入悬浮坞的四个脚本集中放置。

**修改内容**：
- 自仓库根目录移入四个脚本，文件名不变。
- Greasy Fork 的 `@require` 地址不因本地目录变化而改变。

**涉及文件与位置**：
- `dock/page-dock.user.js`
- `dock/jav-code-scanner.user.js`
- `dock/Enhanced_Media_Helper.js`
- `dock/jable & miss.user.js`

### 2026-10-17 · 悬浮坞相关文档移入 dock/docs

**功能**：已接入悬浮坞的脚本文档跟脚本放在同一目录树下。

**修改内容**：
- `docs/jav-code-scanner/`、`docs/enhanced-media-helper/`、`docs/integration/` 移到 `dock/docs/`。
- 仓库 README、AGENTS、PROJECT-STATUS、手册页脚、扩展 skill 和脚本内契约注释改为新路径。
- 三个文档域内部的相对链接保持 `../`，因为它们仍是同级目录。

**涉及文件与位置**：
- `dock/docs/jav-code-scanner/`
- `dock/docs/enhanced-media-helper/`
- `dock/docs/integration/`

### 2026-10-17 · 项目文档对齐当前目录

**功能**：接手文档不再指向已删除的 `PROJECT-STATUS.md`，版本和入口说明与当前脚本一致。

**修改内容**：
- 根 README 改为当前仓库地图。悬浮坞脚本版本和左右控件规则写在 `dock/` 小节。
- AGENTS 不再要求维护 `PROJECT-STATUS.md`。
- JCS 使用指南补充「扫描」左右控件。EMH 架构锚点改为 v3.7.17，并注明行号不再作为定位依据。
- 集成指南版本锚点改为 scanner v1.5.94 / EMH v3.7.17。

**涉及文件与位置**：
- `README.md`
- `AGENTS.md`
- `dock/docs/jav-code-scanner/README.md`
- `dock/docs/enhanced-media-helper/architecture-enhanced-media-helper.md`
- `dock/docs/integration/integration-emh-scanner.md`

### 2026-10-17 · 全屏时字幕跟着全屏元素

**功能**：视频全屏时字幕不再被挡在全屏层外面。

**修改内容**：
- `jable & miss.user.js` 5.23 → 5.24。
- 字幕层平时挂在 `body`，使用 fixed。进入全屏后挂进 `fullscreenElement`，改用 absolute。
- 监听 `fullscreenchange` 和 `webkitfullscreenchange`。退出全屏后回到 `body`。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`Renderer.subtitleHost`、`forceDomSubtitleLayer`

### 2026-10-17 · 全屏字幕按视频画面定位

**功能**：全屏后字幕不再相对整个播放器盒子定位。

**修改内容**：
- `jable & miss.user.js` 5.24 → 5.25。
- 用当前视频的可视矩形计算字幕的 `left`、`top` 和宽度。横向、垂直滑杆仍按画面百分比生效。
- 字幕底部对齐计算出的位置，避免多行字幕向上挤出画面。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`Renderer.placeSubtitle`

### 2026-10-17 · 从悬浮坞打开后面板不再漂移

**功能**：点 CC 打开面板后，再点面板内容不会把面板拽走。

**修改内容**：
- `jable & miss.user.js` 5.25 → 5.26。
- 打开时改走 `placeDock`，同步内部坐标和元素位置。后续点击或窗口缩放都按这个位置重排。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`openPanel`

### 2026-10-17 · 脚本自己关闭面板时同步悬浮坞

**功能**：面板由脚本自己的关闭按钮、点击空白或 Esc 关闭时，悬浮坞左边状态跟着关掉。

**修改内容**：
- 字幕脚本 5.26 → 5.27。所有关闭字幕面板的路径都走 `closePanel()`，并调用 `setActive`。
- EMH 3.7.17 → 3.7.18。`PanelStore.set` 发现 `visible` 变化时同步 `emh-library`。
- JCS 1.5.94 → 1.5.95。关闭按钮、Esc、原浮钮切换和主动打开都同步 `jcs-scanner`。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`closePanel`
- `dock/Enhanced_Media_Helper.js`：`PanelStore.set`
- `dock/jav-code-scanner.user.js`：面板打开与关闭路径

### 2026-10-17 · 扫描数量显示在悬浮坞

**功能**：原浮钮上的扫描数量改到悬浮坞「扫描」旁边。

**修改内容**：
- JCS 1.5.95 → 1.5.96。
- `renderPanelMeta` 调用已有的 `PageDock.setBadge('jcs-scanner', 数量)`。没有结果时清空。超过 99 显示 `99+`。
- 不改悬浮坞。

**涉及文件与位置**：
- `dock/jav-code-scanner.user.js`：`renderPanelMeta`

### 2026-10-17 · Jable 评论时间并入字幕脚本

**功能**：评论时间列表只在 Jable 启用，默认打开，和 CC 共用同一个脚本开关。

**修改内容**：
- `jable-time-jump.js` 1.9.0 → 1.10.0。去掉自动启动，改为 `window.JableTimeJump.setEnabled`。关闭时移除时间列表。
- 字幕脚本 5.27 → 5.28。`@require ./jable-time-jump.js`。脚本开关变化时同步时间列表。
- Missav 页面不调用这个模块。

**涉及文件与位置**：
- `dock/jable-time-jump.js`：`setEnabled`
- `dock/jable & miss.user.js`：`@require`、`setScriptEnabled`

### 2026-10-17 · 评论时间代码直接迁入字幕脚本

**功能**：不再通过独立文件或 `@require` 挂评论时间功能。

**修改内容**：
- 字幕脚本 5.28 → 5.29。
- `jable-time-jump.js` 的时间解析、评论链接、自动加载和时间列表代码直接放进字幕脚本的 `JableTimeJump`。
- 删除 `dock/jable-time-jump.js`。Jable 上仍和 CC 共用 `STATE.enabled`，Missav 不启动。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`JableTimeJump`
- `dock/jable-time-jump.js`：删除

### 2026-10-17 · 时间列表显隐只跟右侧开关

**功能**：评论更新不能在脚本关闭后把时间列表重新画出来。

**修改内容**：
- 字幕脚本 5.29 → 5.30。
- `JableTimeJump.setEnabled` 写入 `timeEnabled`。`renderSidebar` 在关闭时直接移除列表，不再因为评论变化重建。
- 列表上的关闭也走同一个关闭状态。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`timeEnabled`、`renderSidebar`、`setEnabled`

### 2026-10-17 · 右侧开关当场控制时间列表

**功能**：不刷新页面，右侧开关关闭就隐藏时间列表，打开就重新显示。

**修改内容**：
- 字幕脚本 5.30 → 5.31。
- 开关不再直接调用内层的 `JableTimeJump`。它在另一个函数作用域里，调用不到。
- 改为派发 `msv-script-enabled`。时间模块监听后立刻移除或重建列表。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`setScriptEnabled`、`JableTimeJump.setEnabled`

### 2026-10-17 · 评论时间显示在进度条上

**功能**：时间点和时间段画在播放器进度条上，全屏时跟着进度条显示。

**修改内容**：
- 字幕脚本 5.31 → 5.32。
- 单个时间画成刻度，时间段画成区间。点击跳到起点。
- 右侧开关关闭时，进度条标记和时间列表一起移除。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`renderProgressMarks`

### 2026-10-17 · 全屏右侧时间刻度

**功能**：全屏时不再把时间点压在进度条上，改为播放器右侧的横向刻度。

**修改内容**：
- 字幕脚本 5.32 → 5.33。
- 刻度挂在 `.plyr` 内，只在全屏显示。单个时间是短横线，时间段是更长的横线，点击热区比进度条上的点大。
- 点击仍跳到起点。右侧开关关闭时移除。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`#jable-comment-time-rail`、`renderProgressMarks`

### 2026-10-17 · 右侧刻度按数量均匀排列

**功能**：全屏右侧刻度不再按片长时间隔拉开。

**修改内容**：
- 字幕脚本 5.35 → 5.36。
- 每个时间点和时间段各占一行，行高 16px。数量少时尺子短，数量多时变长，最高 70%，超出后在刻度区内滚动。
- 点击仍跳到真实时间。时间段只是横线更长，不再按时间跨度拉高。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`#jable-comment-time-rail`、`renderProgressMarks`

### 2026-10-17 · 选中刻度保持变长

**功能**：选中的右侧刻度保持长线，直到选择另一个，或播放进入下一个时间段。

**修改内容**：
- 字幕脚本 5.36 → 5.37。
- 刻度记录起止秒数。播放进入某个时间段时自动选中该段；离开后如果没有进入下一段，仍保持上次选中。
- 点击刻度或侧栏时间也会更新选中状态。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`currentRailPoint`、`updateSelectedSidebarItem`

### 2026-10-17 · 修正字幕脚本版本号

**功能**：避免把脚本版本从 5.37 误写成 71。

**修改内容**：
- `@version` 改为 5.38。脚本名已包含评论时间跳转。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`@version`

### 2026-10-17 · 字幕脚本升到 6.0

**功能**：版本号从 5.38 升到 6.0。

**修改内容**：
- `@version` 5.38 → 6.0。行为没有另外改动。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`@version`
- `README.md`：版本表

### 2026-10-17 · 右侧刻度区不再误暂停

**功能**：全屏时点右侧刻度附近，不会再点到画面导致暂停。

**修改内容**：
- 字幕脚本 5.34 → 5.35。
- 右侧刻度条改为可点击区域，挡住背后的播放器点击。
- 刻度热区加高到 12px。点空白只拦截，不暂停；点刻度仍跳转。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`#jable-comment-time-rail`、`renderProgressMarks`

### 2026-10-17 · 右侧时间刻度收短

**功能**：全屏右侧刻度不再拉满播放器高度，相邻刻度更近。

**修改内容**：
- 字幕脚本 5.33 → 5.34。
- 刻度尺改为垂直居中，高度 `min(240px, 42%)`。时间百分比仍按这条较短的尺计算。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`#jable-comment-time-rail`

### 2026-10-21 · 字号 / 垂直 / 横向三项记忆

**功能**：字号、垂直位置、横向位置现在都会跨刷新记住。

**根因**：
1. **字号完全没存**。`STATE.fontSize` 直接用 `CONFIG.defaultFontSize` 初始化，全脚本没有任何读取或写入字号存储的代码，刷新必然回到默认值。
2. **垂直/横向的存储逻辑本身是好的**（`msv-subtitle-pos-v1` 存 `bottom` + `x`），但被第 3 点连累。
3. **`localStorage` 不可用会让整个脚本崩掉**。原代码在顶层直接读 `localStorage.getItem('msv-script-enabled')`，iOS 无痕模式或 Safari「阻止所有 Cookie」下这一句抛 `SecurityError`，IIFE 中断，悬浮坞根本不渲染 —— 用户看到的现象就是「三项全都没记住」。

**修改内容**：
- 字幕脚本 6.3 → 6.4。
- 新增统一存储键 `msv-subtitle-view-v2`，三项（`bottom` / `x` / `fontSize`）一起读写，不再出现「只记住一部分」。
- 新增 `storageGet` / `storageSet`：全部包 `try/catch`，并维护一份 `memoryStore` 内存副本 —— 存储不可用时本次会话内仍能记住设置；`localStorage` 抛错不再中断脚本。
- 所有直接 `localStorage` 调用（脚本开关、悬浮坞位置、设置读写）统一改走这两个函数。全文现在只剩 `storageGet` / `storageSet` 内部两处真正触碰 `localStorage`。
- 兼容旧键 `msv-subtitle-pos-v1`：先读旧键再读新键，老用户已保存的位置不丢；新键优先。
- 脏数据防护：`bottom` / `x` 夹到 0~100；`fontSize` 超出滑杆范围（12~60）或非数字时丢弃回默认，避免脏数据把字号顶到不可读；非法 JSON 不崩溃。
- 三个滑杆都补 `onchange = oninput` 兜底 —— 触屏上拖动可能只派发 `change`，`input` 被手势吞掉时就不会保存。
- `STATE.fontSize` 从字符串改为 `Number`，与存储里的数值类型一致。

**验证**：`node --check` 通过。新增 29 项断言全部通过：三项写入同一份存储、刷新后字号 30 / 垂直 25% / 横向 70% 全部恢复且滑杆 value 同步、旧键被继承且新键优先、脏数据被夹取或丢弃、`localStorage` 被禁用时脚本不崩溃且悬浮坞/面板正常渲染、仅派发 `change` 也能保存。前三轮的 29 + 41 + 35 项回归全通过（共 134 项）。**未在真机 iPhone 17 验证**，无痕模式下的实际行为需真机确认。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`@version`、`VIEW_KEY` / `LEGACY_POS_KEY` / `memoryStore`、`storageGet` / `storageSet` / `clampPercent`、`readSavedView` / `savedView`、`STATE.fontSize`、`saveView`、三个滑杆的 `oninput` / `onchange`、`placeDock`、`setScriptEnabled`
- `README.md`：`dock/` 版本表

### 2026-10-21 · 移动端面板与字幕字号收敛

**功能**：移动端字幕面板不再拉满屏宽，时间条与右侧刻度整体收小；字幕默认字号按屏幕宽度分档，手机上不再用桌面 24px。

**问题**：上一版移动端面板是 `left:8px; right:8px` 全宽，在 iPhone 17（402×874 CSS px）上 386px 宽显得过大；时间条条目 40px 高、13px 字、容器 8px 内边距也偏厚重；字幕默认字号固定 24px，在 402px 宽的屏上一行放不下多少字。

**修改内容**：
- 字幕脚本 6.2 → 6.3。
- 新增 `defaultSubtitleFontSize()`，按视口宽度分三档：`≤480px` → 17px（iPhone 竖屏）、`≤820px` → 19px（手机横屏 / 小平板）、其余 24px。`CONFIG.defaultFontSize` 改用它。
- 面板改为固定宽度：CSS 兜底 `width: min(320px, calc(100vw - 24px))`；`placePanel()` 在移动端写入实际宽度并按悬浮坞所在侧贴靠（`left` 或 `right` 只写一个），不再全宽拉伸。
- 移动端内部尺寸整体收一档：头部 padding `10/12/8` → `8/10/7`、标题 12 → 11.5px、`.msv-body` padding `10/12/12` → `8/10/10`、gap 8 → 7、标签 10 → 9.5px、按钮 12 → 11.5px、列表项 12 → 11.5px、列表高度上限 `38dvh` → `34dvh`、圆角 16 → 14px。输入框仍保留 16px（低于此值 iOS 聚焦会放大整页），只收 padding。
- 时间条收小：容器 padding `8/10` → `6/8`、圆角 14 → 12px、标题 11 → 10.5px、条目 `min-height` 40 → 36px、`min-width` 58 → 50px、`font-size` 13 → 12.5px（区间 12 → 11.5px）、关闭按钮 26 → 22px。
- 右侧刻度收小：宽度 76 → 66px、`max-height` 56% → 52%、热区 24 → 22px、线宽 26 → 24px、区间线 38 → 34px、选中线 48 → 42px。
- `placePanel()` 的移动端判定改用 `matchMedia` + UA，与 CSS 的 `@media` 保持同一条件；不再用 `getComputedStyle(panel).position` 反推（依赖样式解析结果，环境差异下不可靠）。

**验证**：`node --check` 通过。按 iPhone 17 视口（402×874）新增 35 项断言全部通过：默认字号 17px 且滑杆初值/填充比例同步、字幕层实际 font-size 为 17px、面板宽度落在 240~320px 且只贴一侧、时间条各尺寸与 safe-area/横向滚动/关闭按钮常显均符合；桌面端字号仍 24px、时间侧栏仍贴视频左侧；800px 走 19px 档、844px 走 24px 档。前两轮的 29 + 41 项回归断言重跑全通过。**未在真机 iPhone 17 验证**，实际观感与 `env()` 取值需真机确认。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`@version`、`defaultSubtitleFontSize`、`CONFIG.defaultFontSize`、注入样式块移动端段、`isMobilePanel`、`placePanel`、`#jable-comment-time-sidebar.jcts-touch` 系列、`#jable-comment-time-rail.jcts-touch` 系列
- `README.md`：`dock/` 版本表

### 2026-10-21 · 修复滑杆轨道不可见，时间点适配移动端

**功能**：字号 / 垂直 / 横向三条滑杆的轨道恢复可见，并显示已填充比例；Jable 评论时间点在移动端改为底部横向时间条，不再是贴视频左侧的 PC 竖栏。

**问题 1 根因**：上一版给 `.msv-slider` 加了 `-webkit-appearance: none`，该属性会移除浏览器原生轨道绘制，但当时只写了 `::-webkit-slider-thumb`，没有写 `::-webkit-slider-runnable-track`，结果只剩一个滑块圆点、整条轨道不可见。

**问题 2 根因**：时间点侧栏是纯 PC 交互。侧栏固定贴视频左侧 `128px` 宽竖排，手机上视频满宽，`rect.left - width - gap` 算出负数后被夹到 `8px`，直接压在画面上；只能按住 11px 小标题拖动；关闭按钮平时 `opacity:0` + `pointer-events:none`，要先点侧栏才显形，触屏上等于没有关闭入口；右侧刻度只有 16px 高、18~28px 宽，选中态依赖 `:hover`（触屏会黏住）。

**修改内容**：
- 字幕脚本 6.1 → 6.2。
- 滑杆：补 `::-webkit-slider-runnable-track`（6px 高、圆角）与 `::-moz-range-track` / `::-moz-range-progress`；thumb 改为白色圆点并用 `margin-top: -6px` 在轨道上居中；已填充段用 CSS 变量 `--msv-fill` 画渐变。
- 新增 `syncSliderFill()`，在 `oninput` 与初始化时写入 `--msv-fill`，三条滑杆（垂直 / 横向 / 字号）都会随值实时更新。
- 新增 `isTouchLayout()`（`max-width:820px`、`pointer:coarse` 或移动 UA），`renderSidebar` / `renderProgressMarks` 据此给侧栏和刻度加 `jcts-touch`。
- 移动端侧栏改为底部固定横条：`left/right: 8px`、避开 `env(safe-area-inset-bottom)`、半透明背景加模糊；列表 `flex-direction: row` 横向滚动、隐藏滚动条；条目最小 `40px` 高、`13px` 字，点按即跳转。
- 移动端关闭按钮常显（`opacity:1`、`pointer-events:auto`、26px 见方），不再依赖 `pointerdown` 才浮现。
- 移动端刻度热区加高到 24px、线宽加大，`jcts-selected` 不依赖 hover。
- `positionSidebar` 在触屏模式下不再写死 `left/top`，交给 CSS 固定；`bindSidebarDragging` 在触屏模式下直接跳过，避免标题拖动抢走横向滚动。
- `clampSidebarPosition` 改用 `visualViewport` 尺寸；`bindLayoutUpdates` 补 `orientationchange` 与 `visualViewport.resize`。
- 桌面端行为完全保留：仍贴视频左侧、仍可拖动、标题仍提示「按住并拖动」。

**验证**：`node --check` 通过。jsdom 41 项断言全部通过：三条滑杆的 `--msv-fill` 初值分别为 `8%` / `50%` / `25%`，拖到端点后变为 `100%` / `0%`；移动端侧栏带 `jcts-touch` 且不写死 `left/top`、关闭按钮常显可点、条目点击能选中并跳转、关闭能移除侧栏；桌面端侧栏不带 `jcts-touch`、仍写死定位、标题仍提示拖动。上一轮 iOS 兼容的 29 项断言重跑仍全通过。**未在真机 iOS Safari 验证**，滑杆自绘轨道与 `env()` 实际取值需真机确认。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`@version`、注入样式块（`.msv-slider` 系列、`#jable-comment-time-sidebar.jcts-touch` 系列、`#jable-comment-time-rail.jcts-touch`）、`isTouchLayout`、`syncSliderFill`、`renderSidebar`、`renderProgressMarks`、`positionSidebar`、`bindSidebarDragging`、`clampSidebarPosition`、`bindLayoutUpdates`
- `README.md`：`dock/` 版本表

### 2026-10-21 · 修复字幕脚本在 iOS 上完全不工作

**功能**：`jable & miss.user.js` 在 iOS Safari（Userscripts 扩展）上现在能正常注入样式、显示 CC 悬浮坞并打开面板；面板不再在窄屏上溢出，输入框聚焦不再放大整页，滑杆和拖动按触屏方式工作。

**根因**：脚本直接调用 `GM_addStyle(...)`。iOS 的 Userscripts 扩展只注册 `GM.addStyle`（见 quoid/userscripts `src/ext/content-scripts/api.js` 的导出表与 `entry-userscripts.js` 的 `@grant` 映射），没有 `GM_addStyle`。该调用抛 `ReferenceError`，整个 IIFE 在这一步中断，界面完全不出现，而 Userscripts 的外层 `try/catch` 只往控制台打一行错误。

**修改内容**：
- 字幕脚本 6.0 → 6.1。
- 新增 `MsvGM` 兼容层：`addStyle` 依次尝试 `GM_addStyle` → `GM.addStyle` → 自插 `<style>`；`request` 依次尝试 `GM_xmlhttpRequest` → `GM.xmlHttpRequest` → 页面 `XMLHttpRequest`。刻意不声明名为 `GM` / `GM_xmlhttpRequest` 的局部变量，避免遮蔽管理器注入的同名 API。
- `@grant` 补 `GM.xmlHttpRequest`、`GM.addStyle`；样式与 5 处请求调用改走兼容层。
- 触屏：`#msv-dock` 的 `touch-action` 由 `none` 改为 `manipulation`（原来连面板列表都无法滚动），拖动保留在 `#msv-fab` / `.msv-head` 上；`point()` 兼容 `changedTouches`；补 `touchcancel` 收尾，避免页面滚动中断触摸序列后卡在拖动态；拖动结束后 400ms 复位 `dragMoved`，防止下一次点按被吞。
- 视口：新增 `viewportSize()`，位置夹取改用 `visualViewport`；监听 `visualViewport` 的 `resize`/`scroll` 与 `orientationchange`。
- 布局：窄屏（`max-width:820px` 或 `pointer:coarse`）面板改为 fixed 贴底抽屉并避开 `env(safe-area-inset-bottom)`；桌面端 `placePanel()` 用视口把面板夹回可见区域。面板补 `100vh` + `100dvh` 双写 `max-height`。
- iOS 细节：输入框字号 12px → 16px（低于 16px 会触发 Safari 聚焦自动缩放）；range 滑杆加 `-webkit-appearance` 与自定义 thumb，`touch-action: pan-y`；按需加 `-webkit-user-select` / `-webkit-tap-highlight-color`。
- 挂载点由 `document.body` 改为 `document.documentElement`，避免站点给 `body` 加 `transform`/`filter` 时内部 `position:fixed` 退化为相对 `body` 定位。
- 列表滚动条显式声明 track 透明，符合仓库滚动条规范。
- 回归兼容：Tampermonkey / Violentmonkey 仍优先走 `GM_addStyle` 老路径。

**验证**：`node --check` 通过。jsdom 模拟三种环境（仅 `GM.addStyle` 的 iOS 环境、有 `GM_addStyle` 的 Tampermonkey 环境、无任何 GM API）共 29 项断言全部通过：三种环境均无异常且能建出 `#msv-dock` / `#msv-fab` / `#msv-panel`；触屏单击开合面板、拖动改位、`touchcancel` 收尾、拖动后不误触均符合预期；自动搜索确实经 `GM.xmlHttpRequest` 发出。**未在真机 iOS Safari 上验证**，媒体查询与 `env()` 的实际取值需真机确认。

**涉及文件与位置**：
- `dock/jable & miss.user.js`：`@version`、`@grant`、`MsvGM`、`MsvGM.addStyle`、`MsvGM.request`、注入样式块、`viewportSize`、`clampDock`、`placePanel`、`dragStart`/`dragMove`/`dragEnd`、`UIBuilder.build` 挂载点、`openPanel`
- `README.md`：`dock/` 版本表

### 2026-10-17 · 调整 PageDock 接入说明

**功能**：写明脚本自己关闭面板时也要同步左边状态。

**修改内容**：
- `dock/docs/page-dock.md` 增加强制同步规则、三个已接入脚本的同步点和内部关闭示例。
- 接入步骤增加「每次打开或关闭都调用 `setActive`」。

**涉及文件与位置**：
- `dock/docs/page-dock.md`

### 2026-10-17 · 增加 PageDock 接入说明

**功能**：给后续脚本一份可执行的悬浮坞接入说明。

**修改内容**：
- 新建 `dock/docs/page-dock.md`：安装、左右控件、`@require`、登记示例和 API。
- 根 README 与 AGENTS 指向这份说明。

**涉及文件与位置**：
- `dock/docs/page-dock.md`
- `README.md`
- `AGENTS.md`

### 2026-10-29 · 悬浮坞菜单收起、角标不再重建、大窗下不被盖住（PageDock v1.3.9）

**功能**：点名字后菜单收起，不再压在刚打开的面板上；扫描数量不再让菜单每 0.6 秒重建一次；扫描大窗打开时悬浮坞仍在最上层；打开态与停用态更容易分辨，触屏热区 44px，Esc 可关菜单。

**问题**（2026-10-29 产品与视觉评审）：
- 左边名字的 click 只切换状态，菜单一直开着，盖住扫描侧栏、CC 面板与番号库抽屉的右下区域；三个接入脚本也都没有调用 `close()`。
- `setBadge` 无条件 `renderMenu()` 整体重建菜单。悬浮坞挂在 `body` 内，扫描监听 `body` 的 `MutationObserver` 看到菜单变化后 600ms 重扫，重扫又调用 `setBadge`，形成永续循环。实测四脚本同页零交互 10 秒：`setBadge` 17 次、菜单记录 68 条，值始终不变。
- 扫描大窗锁滚动时给 `body` 设 `position: fixed`，`body` 成为层叠上下文，悬浮坞被压到挂在 `<html>` 下的 `#jcs-host` 之下。
- 打开态底色（.08）比悬停（.1）还淡；停用行整行 `opacity: .45`，右边开关也像不可用；角标 10px 白字对 `#0a84ff` 约 3.6:1；触屏热区 36/28px；`mousemove` 与非 passive 的 `touchmove` 全站常驻在 `document` 上；慢速拖动按相邻两步判断位移，松手后弹回原处；窗口缩小再放大后浮钮停在中途；没有 Esc 关菜单。

**修改内容**：
- `@version` 与桩内 `version` 1.3.8 → 1.3.9。
- 左边名字：回调之后在 `finally` 里 `setOpen(false)` 收起菜单。右边开关行为不变，菜单保持展开。
- `setBadge`：值未变直接返回；变化时由 `paintBadge` 只改该行角标文字，必要时增删角标节点，不再 `renderMenu()`。
- 挂载点：宿主插到 `<html>` 下、`<body>` 之前（没有 body 时追加到 `<html>` 末尾）。脱离 `body` 的层叠上下文，`body` 上的 MutationObserver 也看不到菜单变化；同为最高 z-index 的番号库灯箱、字幕提示仍按文档顺序在悬浮坞之上。
- 打开态：行底色 .12、左侧 3px 竖条、名字加粗、标记提亮；悬停仍是 .1 底色。停用态：只淡化名字按钮，开关保持不透明。角标底色 `#0a6fe0`（对白字 4.81:1）、11px。
- 菜单：按所在一侧剩余空间设置 `max-height` / `max-width`，项多或屏幕矮时在菜单内滚动；滚动条按 AGENTS.md 规范只画 thumb、轨道透明；名字过长时显示省略号。
- 样式隔离：宿主及子元素 `box-sizing: border-box`，显式 `line-height` / `font-weight` / `letter-spacing`，不再随页面全局样式变化。
- 触屏：`pointer: coarse` 下行、名字按钮、开关热区 44px；浮钮视觉仍 36px，`::after` 外扩 4px 热区。
- 拖动：move / end 监听只在拖动期间挂到 `document`，松手移除；补 `touchcancel`；右键不进入拖动；位移按离起点的累计距离判断；松手在浮钮外时稍后清除「刚拖过」标记，不吞掉下一次键盘操作。
- 缩放：resize 时按记住的位置（没拖过则为默认右下角）重新夹进视口。位置另在内存中保留一份，`localStorage` 不可写时本次会话仍能记住。
- 键盘与读屏：Esc 收起菜单（捕获阶段处理并停止传播，不连带关掉下面脚本的面板），焦点还给浮钮；Enter / 空格打开时焦点进入第一项；鼠标点名字收起后不把焦点留在隐藏的按钮上；`register` 重建菜单时焦点放回同一控件。开关改 `role="switch"` + `aria-checked`，名字按钮加 `aria-pressed`，浮钮加 `aria-controls`，菜单 `role="group"`。
- `prefers-reduced-motion: reduce` 下关闭菜单与开关动画。

**验证**：
- `node --check dock/page-dock.user.js`、`git diff --check` 通过。
- 无头 Chrome（CDP）专项检查 37/37 通过：挂载位置；点名字收起、点开关不收起；`setBadge` 同值 ×50 零 DOM 变化、换值原地更新；拖动监听只在拖动期间存在；每步 1px 的慢速拖动落到新位置；右键不拖动；Esc 不漏给页面上后绑定的捕获与冒泡监听；缩放后回到原位；13 项时菜单不出视口且轨道透明；减少动态；粗指针热区 44px；存储不可写时的位置记忆；同页两份库只有一个实例；`<body>` 出现前登记。
- 用评审 harness 复测四脚本同页：零交互 10 秒 `setBadge` 0 次、菜单记录 0 条、body 记录 0 条（修改前 17 / 68 / 68）；扫描大窗与番号库抽屉同时打开时，浮钮和展开的菜单在 `elementFromPoint` 下都在最上层（修改前被 `#jcs-popup` 盖住）；harness 全量 20 个场景复跑，脚本异常、控制台错误、步骤失败均为 0。
- 仍可复现、属扫描脚本自身的问题（不在本次范围）：从悬浮坞停用「扫描」后新增番号仍被高亮、按「/」仍打开扫描面板（悬浮坞该行同时出现 `is-off` 与 `is-active`）、重新启用后扩展脚本注入两次。悬浮坞这边同值 `setBadge` 已不再重建菜单（M2 场景菜单记录 0 条）。
- 未验证：iOS Safari / Userscripts 真机。Greasy Fork 600709 尚未发布；发布后 Tampermonkey 可能需要手动更新外部库缓存。

**涉及文件与位置**：
- `dock/page-dock.user.js`：元信息与桩 `version`、`setBadge`、`paintBadge`（新增）、`readPos` / `defaultPos` / `place`、`placeMenu`、`setOpen`、`focusFirst`（新增）、`paintItem`、`renderMenu`、`mount`（样式、挂载点、拖动绑定、Esc、resize）
- `dock/docs/page-dock.md`：版本、两控件行为、`close()`、重建说明，新增「挂载位置与层级」「触屏与键盘」
- `README.md`：dock 表版本号、两控件说明

### 2026-12-21 · EMH 番号条目新增演员字段（v3.7.19）

**功能**：番号库每个条目可以记录参演演员，支持多个演员：详情抽屉逐个显示演员并可在详情内编辑；列表行显示演员；搜索也匹配演员名。

**修改内容**：
- `@version` 与 `EMH_API.version` 3.7.18 → 3.7.19。
- `CODE_LIBRARY` 新增 `normActors`（接受字符串数组或逗号 / 中文逗号 / 顿号 / 换行分隔的字符串，去空去重）与 `setActors`；`add` / `markItem` 新建条目带 `actors: []`，可选参数可写多个演员；`importData` 归一 actors；`init` 自愈旧条目缺失或非数组的 actors 为去重数组。
- 详情抽屉信息区新增「演员」字段（无则「暂无演员」）及「编辑演员」按钮（多个演员用逗号分隔）；`ItemRow` 在番号下方显示「演员：…」；搜索同时匹配演员，搜索框占位文案改为「搜索番号、备注或演员…」。
- `EMH_API.addCode(code, title?, remarks?, actors?)` 支持可选第 4 参；新增 `EMH_API.setActors(code, actors)`。

**验证**：`node --check dock/Enhanced_Media_Helper.js` 通过。临时 Node 断言 18 项全部通过：`normActors` 的数组 / 分隔字符串 / 对象 / 去重边界，`add` 与 `markItem` 写入多人演员，`setActors` 更新与去重，`importData` 归一，`exportData` 保留，`init` 为缺 actors 的旧条目补 `[]`。**未在浏览器验证** UI 渲染与编辑交互。

**涉及文件与位置**：
- `dock/Enhanced_Media_Helper.js`：`@version`、`EMH_API.version`、`CODE_LIBRARY.normActors` / `setActors`、`init` 的 actors 自愈、`add` / `markItem` / `importData`、`ItemRow`、`DetailDrawer`、`editActors`、搜索过滤与占位文案、`EMH_API.addCode` / `setActors`
- `dock/docs/enhanced-media-helper/architecture-enhanced-media-helper.md`：版本锚点、版本策略、数据模型、演员字段
- `dock/docs/enhanced-media-helper/standalone-mode.md`：能力覆盖补演员编辑
- `dock/docs/integration/integration-emh-scanner.md`：版本锚点、API 参考表
- `dock/docs/page-dock.md`：番号库版本锚点
- `README.md`：`dock/` 版本表

---

## 三、18mh/（18dm 小说下载器）

### 项目约束

- 单文件油猴脚本 `18mh.user.js`；`@version` 与功能变更同步递增。
- 收藏存 `dm_dl_favorites_v1`，黑名单存 `dm_dl_blacklist_v1`，书目状态存 `dm_dl_status_v1`（GM + localStorage）；下载记录/章节缓存/状态不进 WebDAV。
- 拉黑时若已收藏则取消收藏；取消拉黑不恢复收藏。
- 状态刷新范围 = 已下载 ∪ 已收藏，按 id 去重并排除已拉黑。
- 刷新入口统一为 `refreshLibrary({ manual, scope })`：一次抓取同时产出书目状态与章节更新，不要再新增第二条详情页抓取路径。
- 站点 DOM 以 `jm-*` 命名体系为准（2026-10 改版），旧 `dx-*` / `detail-page__*` / `.poster` 选择器只作兜底保留，新增选择器优先 `jm-*`。核心锚点：`div.jm-wrap[data-novel-info]`、`a.jm-dt-ch`、`[data-rd-text]`、`h1.jm-dt-title`、`.jm-dt-pill--st`、`.jm-dt-meta span`、`.jm-card` / `.jm-card__cover` / `.jm-card__title` / `.jm-card__badge--status`。
- 标签选择功能已于 v4.9.0 移除：站点改版删除了多选标签抽屉，脚本不再寄生站点标签 UI，也不再自建。
- 页面类型决定注入范围：章节页只注入 Dock 与「最新章」提示条，**不注入**卡片阅读条、状态徽章、拉黑毛玻璃。所有「操作后刷新列表」的调用点必须走 `markListCardsOnPage()`，不要直接调 `markListCards()`。
- 已拉黑的书不显示连载/完结、更新时间、「有更新 +N」，也不采集书目状态：刷新范围本就排除黑名单，这些信息对拉黑书没有意义。
- WebDAV 走 Greasy Fork 库 `webdev-component`（`@require`），接入方只接线，不改库源码、不自写表单。
- iOS / 全端均不注册 `GM_registerMenuCommand`；入口只有书库标题栏一个设置按钮。
- WebDAV 下载合并：远端同 id 覆盖，本地独有保留；黑名单 id 从收藏中剔除。

### 2026-10-28 · 书库「已收藏」按最近日期倒序（最新更新在最上面）

**功能**：书库面板的「已收藏」tab 改为按最近日期倒序，最近更新的书排最上面；「已下载」「已拉黑」两个 tab 维持按各自记录时间倒序。

**问题**：
- 收藏 tab 原来只按 `item.time`（收藏时间）排序，书目更新时间只在行内当胶囊展示、不参与排序，于是收藏很久但昨天刚更新的书沉在底部，看不出「哪本有更新」。
- `sortByTime` 直接做 `(b.time || 0) - (a.time || 0)`：当 `time` 是 ISO 字符串（WebDAV 导入的旧数据）时相减得到 `NaN`，比较函数恒不生效，列表会静默保持原顺序，看起来就是「没排序」。

**修改内容**：
- `@version` 4.9.2 → 4.9.3。
- 新增 `toTimeMs(v)`：毫秒 / 秒级时间戳 / 数字字符串 / ISO 字符串统一成毫秒，解析失败返回 0；`sortByTime` 改用它，消除 NaN 比较。
- 新增 `parseUpdateMs(text)`：解析书目更新时间文本（`2026-10-27`、`2026/10/27`、`2026年10月27日`，旧列表卡兜底 `3天前` / `2小时前` / `刚刚`），失败返回 0。
- 新增 `sortFavorites(map, statusMap)`：排序键 = `max(收藏时间, 书目更新时间)`，倒序；同键按书名稳定排序。用 `max` 而非纯更新时间，保证「刚收藏、还没抓到状态」的书不会沉底。
- `renderSheetBody`：收藏 tab 走 `sortFavorites`；`loadStatus()` 提到循环外（原 `getStatus(id)` 每条都重复读一次存储），行内状态复用同一份 `statusMap`。
- 「导出列表」在收藏 tab 也用 `sortFavorites`，导出顺序与界面一致。

**验证**：`node --check` 通过。jsdom 8 项断言全部通过：
- 收藏 tab：2020 年收藏但 2026-10-27 更新 → 第一；2026-10-26 更新 → 第二；无状态记录（2026-10-25 收藏）→ 第三；ISO 字符串 datetime → 第四；
- 收藏行仍显示「2026-10-27更新」胶囊；
- 「已下载」「已拉黑」tab 的 ISO 字符串 `time` 也能正确倒序；
- 搜索过滤作用在新顺序上；
- 无任何状态记录时，收藏 tab 回落到收藏时间倒序。

**未在真实站点验证**；更新时间依赖「刷新状态与更新」/ 自动检查写入的 `dm_dl_status_v1`，从未刷新过的书按收藏时间参与排序。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`@version`、`toTimeMs` / `parseUpdateMs` / `sortFavorites`（新增，紧邻 `sortByTime`）、`sortByTime`、`renderSheetBody`、`bindSheetTabs` 的导出按钮
- `README.md`：18mh 版本号与功能摘要

### 2026-10-27 · 拉黑书不再显示连载/完结与更新标记

**功能**：已被拉黑的书，无论在站点列表卡还是书库列表里，都不再显示「连载中 / 已完结」状态胶囊、更新时间，以及「有更新 +N」。

**问题**：拉黑只是给卡片盖了一层毛玻璃并把书名糊住，状态胶囊、更新时间、「有更新」这些信息照旧注入：
- 站点列表卡：`markListCards` 末尾无条件 `statusLabel(getStatus(id))` 并 `addCardBadge`（`ser` / `fin` 类），拉黑卡上仍会冒出「连载中」。
- 书库列表：`renderSheetBody` 的 `getStatus(id)` / `getUpdateAdd(id)` 同样不问是否拉黑，拉黑 tab 里会显示状态与「有更新」。
- 顺带还有一个数据污染：`readCardStatus` 仍会对拉黑卡采集状态并写进 `dm_dl_status_v1`，留下一条永不刷新也不会显示的脏记录（刷新范围本就排除黑名单）。

**修改内容**：
- `@version` 4.9.1 → 4.9.2。
- `markListCards`：状态胶囊的注入包进 `if (!hasBan)`；拉黑卡的状态采集条件由 `hasDl || hasFav` 改为 `!hasBan && (hasDl || hasFav)`。
- `renderSheetBody`：`getStatus(id)` 改为 `bans[id] ? null : getStatus(id)`，`getUpdateAdd(id)` 改为 `bans[id] ? 0 : getUpdateAdd(id)`。`updateLabel(st)` 收到 `null` 时自身返回空串，更新时间胶囊随之消失。
- 保留未动：拉黑卡的毛玻璃（`.dm-dl-veil` / `.dm-dl-veil-title`）、`dm-dl-banned` 类、书库里的「已拉黑」胶囊，以及未拉黑书的全部标记。

**验证**：`node --check` 通过。jsdom 22 项断言全部通过：
- 站点列表卡：未拉黑的收藏卡与下载卡仍显示「连载中」；拉黑卡不显示「连载中」「已完结」，也没有 `ser` / `fin` 类徽章，但毛玻璃与 `dm-dl-banned` 仍在；
- 书库收藏 tab：401 显示「连载中」与「有更新 +3」；
- 书库拉黑 tab：402 显示「已拉黑」，不显示「连载中」、「有更新」，也没有更新时间胶囊；
- 结构断言：4 处保护条件均已就位。

连同前几轮回归共 131 项全部通过（24 章节页 + 34 改版适配 + 29 刷新链路 + 22 滚动条 + 22 本次）。**未在真实站点验证**。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`@version`、`markListCards`、`renderSheetBody`

### 2026-10-27 · 章节页不再注入卡片装饰

**功能**：阅读页（`/novel_chapter/`）只保留 Dock 悬浮条与「最新章」提示条，正文页不再出现卡片阅读条、状态徽章、拉黑毛玻璃。

**问题**：`boot()` 末尾无条件调用 `markListCards()`，而该函数遍历页面上所有 `a[href*="/novel/detail/"]` 注入装饰。章节页的正文下方通常有推荐位/侧栏，引用其它书的详情链接，于是正文页也长出「📖 阅读」条、已下载/已收藏徽章和拉黑毛玻璃——这些是列表页的语义，在阅读页上是噪音。另外 6 处「用户操作后刷新列表」的调用点（刷新状态、收藏/拉黑切换、清空记录、书库删除、下载完成）同样无条件注入，在章节页操作书库后会把装饰重新长回来。

**修改内容**：
- `@version` 4.9.0 → 4.9.1。
- `markListCards(cleanupOnly)` 新增参数：完成清理（移除 `.dm-dl-card-badge` / `.dm-dl-reader-bar` / `.dm-dl-veil`、摘掉 `.dm-dl-banned`）后若是 `cleanupOnly` 直接 return，不再新建任何节点。
- 新增 `markListCardsOnPage()`：按 `location.pathname` 判断是否章节页，自动传 `cleanupOnly`。所有 6 处调用点统一改走它，避免在章节页重新注入。
- `boot()` 里把页面类型判断提前到函数开头（`isChapterPage`），下载中提前返回的分支也走 `markListCardsOnPage()`。
- 章节页仍保留：Dock 悬浮条（唯一操作入口）、`#dm-dl-latest-tip` 最新章提示条。

**保留未动**：详情页的书名旁徽章（`injectTitleBadges`，`h1.jm-dt-title` + 已下载/已收藏/已更新/已拉黑）本来就只在详情页分支调用，章节页从未有过，本次未改。

**验证**：`node --check` 通过。jsdom 24 项断言全部通过：
- 章节页：无 `.dm-dl-reader-bar` / `.dm-dl-card-badge` / `.dm-dl-veil` / `.dm-dl-banned`；推荐卡封面未被写入 `position`（证明 `addReaderBar` 未执行）；
- 章节页：Dock 存在且内容非空、`#dm-dl-latest-tip` 容器存在；
- 章节页二次启动、切换书库 tab 后仍无装饰；
- 列表页：阅读条 3 个、徽章与毛玻璃正常；
- 详情页：书名旁「已下载」「已收藏」徽章正常。

连同前三轮回归共 109 项全部通过（34 改版适配 + 29 刷新链路 + 22 滚动条/时间胶囊 + 24 本次）。**未在真实站点验证**。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`@version`、`markListCards`、`markListCardsOnPage`、`boot`、6 处列表刷新调用点

### 2026-10-27 · 适配 18mh.net 改版（jm-* 体系），移除标签选择功能

**功能**：站点 2026-10 改版后 `18mh.user.js` 全面失效，本次恢复章节标题、正文提取、书目状态、列表卡标记；并移除已无宿主可挂的标签选择功能。

**问题（站点改版实测，2026-10-27）**：
站点把 `dx-*` / `detail-page__*` / `.poster` 命名体系整体换成 `jm-*`，多处选择器归零：

| 原选择器 | 线上实际 | 后果 |
|---|---|---|
| `.detail-page__chapter-badge` / `__chapter-title` | `.jm-dt-ch__no` / `.jm-dt-ch__t` | 章节标题全部退化为「第N章」，TXT 目录丢失标题 |
| `.article .line` / `div.line` | `div.jm-rd-text[data-rd-text] > p` | 正文提取靠第三个兜底 `.article p` 勉强可用 |
| `main[data-novel-info]` | `div.jm-wrap[data-novel-info]` | 书名/状态码/书目 id 采集失败 |
| `.detail-page__cover-corner-badge` | `.jm-dt-pill--st` | 状态胶囊采集失败 |
| `.detail-page__meta-row span` | `.jm-dt-meta span` | 更新时间采集失败 |
| `.poster` / `.dx-bg-linear` | `.jm-card__cover` / `.jm-card__badge--status` | 列表卡状态、毛玻璃、阅读条挂载失败 |
| `h1.detail-page__title` / `h1.dx-title` | `h1.jm-dt-title` | 标题徽章退化到任意 h1 |
| `.dx-middle-popup` / `.dx-tag-list` / `.multi-select-btn` | **全部不存在** | 标签选择功能整体报废 |

**修改内容**：
- `@version` 4.8.0 → 4.9.0。
- `parseChaptersIn`：选择器改为 `a.jm-dt-ch` → `.jm-dt-grid a[href*="novel_chapter"]` → `a[href*="/novel_chapter/"]`；标题取 `.jm-dt-ch__no` + `.jm-dt-ch__t`，并去掉 `__t` 与 `__no` 重复的「第N章」前缀（线上存在 `第 169 章` 带空格的变体与 `第331-340章` 这类非标准编号）。
- `extractContent`：优先 `[data-rd-text]` → `.jm-rd-text` → `.article`，取内部 `<p>`；旧 `.article .line / div.line / .article p` 保留兜底。
- 新增 `NOVEL_INFO_SELECTOR = '[data-novel-info]'` 与 `readNovelInfoDoc(doc)`，把 `main[data-novel-info]` 放宽到任意宿主元素；`readNovelTitleFromPage`、`readNovelIdFromPage`、`readDetailStatus`、`boot` 全部改用它。JSON 字段名（`novel_id` / `novel_title` / `content_status`）站点未改，无需字段映射。
- `readDetailStatus`：状态胶囊改 `.jm-dt-pill--st`（兜底 `.jm-dt-pill`、`.detail-page__cover-corner-badge`）；meta 行改 `.jm-dt-meta span`（兜底旧类名），并新增「单独日期」识别（`/^\d{4}-\d{2}-\d{2}$/`）作为更新时间。
- `readCardStatus`：状态改 `.jm-card__badge--status`（兜底 `[class*="jm-card__badge"]`、旧 `.dx-bg-linear`）；卡片时间仍只认 `span.mr-auto`，取不到就不写，避免脏值。
- `injectTitleBadges`：书名改 `h1.jm-dt-title`（兜底旧类名与 `.jm-dt-title`）。
- `markListCards`：卡片容器改 `a.closest('.jm-card')`（兜底 `li` / `article` / `parentElement`），修复徽章错误挂到封面链接上的问题；标题改 `.jm-card__title`。
- `veilBannedCard` / `addReaderBar`：封面宿主改 `.jm-card__cover`（兜底 `.poster`），毛玻璃与阅读条重新挂到封面内。
- **移除标签选择功能**：删除 `tagPicker` 模块（`bindTagPicker` / `openTagPicker` / `renderTagSheetBody` / `submitTagPicker` / `isTagTrigger` / `collectSiteTags` / `selectedIdsFromContext` / `parsePageUrlStore` / `syncSelectedToSite` / `hideSiteTagPopups`）、标签抽屉 DOM（`#dm-dl-tag-mask` 整块）、标签相关 CSS（约 30 条规则）、Esc 与点击遮罩的关闭分支、`boot` 里的 `bindTagPicker()` 调用。站点已无多选标签 UI，脚本不再寄生、也不再自建替代界面。
- 保留 `.dm-dl-tag*` 样式：那是书库条目里的「已下载/已收藏/已拉黑/连载中」状态胶囊，与标签抽屉无关。

**验证**：`node --check` 通过。用 2026-10-27 真实抓取的站点结构做 jsdom 回归，34 项断言全部通过：
- 真实详情页解析：169 章全部命中，`__no`=「第1章」、`__t`=「了无性趣的男大学生和性瘾女友」，标题拼接正确；
- 真实章节页：`[data-rd-text]` 内 26 个 `<p>`，正文提取正常；
- `data-novel-info` 在 `div.jm-wrap` 上可读到 `novel_id=106` / `novel_title` / `content_status=serializing`；
- 状态胶囊「连载中」、meta 行「… 连载中 2025-06-29 更新」均可解析；
- 列表卡：`.jm-card` 识别、徽章落在 `.jm-card__top`、毛玻璃与阅读条落在 `.jm-card__cover`；
- 标签功能零残留（`dm-dl-tag-mask` / `dx-middle-popup` / `dx-tag-list` / `multi-select-btn` 均无引用）；
- 旧结构（`main[data-novel-info]` + `detail-page__*`）仍能工作，镜像站不受影响。

同时重跑 v4.8.0 的 29 项刷新链路断言，全部通过（共 63 项）。**未在真实站点做完整手动下载验证**，章节标题拼接与正文分段建议实际下一本书确认。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`@version`、`parseChaptersIn`、`extractContent`、`NOVEL_INFO_SELECTOR` / `readNovelInfoDoc`、`readNovelTitleFromPage`、`readNovelIdFromPage`、`readDetailStatus`、`readCardStatus`、`injectTitleBadges`、`markListCards`、`veilBannedCard`、`addReaderBar`、`boot`、注入样式块、`ensureDOM`
- 已移除：`tagPicker` 模块及其全部辅助函数、`#dm-dl-tag-mask` DOM、标签抽屉 CSS

### 2026-10-23 · 合并「刷新状态」与「检查更新」

**功能**：书库标题栏原来的「刷新状态」和「检查更新」两个按钮合并为一个「刷新状态与更新」按钮。一次详情页抓取同时产出书目状态和章节更新，不再重复请求。

**问题**：
1. 两个按钮请求的是同一个 `GET /novel/detail/{id}`，解析同一份 HTML，只是各取不同字段（状态取徽章与 meta 行，更新取章节列表）。分开后同一本书被请求两次。
2. `checkFavUpdates` 的 `add` 累加器依赖 `prev.maxId` 判断增量；两条路径并发时都读到同一个旧 `maxId`，后写的一方会把同一个 `delta` 再加一遍，`有更新 +N` 虚高。
3. `maybeAutoCheckUpdates` 用 `autoCheckRan` 布尔值防重入，按钮用 `busy` class 防重入，两个锁互不相干，挡不住彼此。
4. 两条路径各自维护一份 `CONC=4` 并发池（复制粘贴），加上已有的 `mapPool`，共三处重复实现。
5. 拉黑一本书后，`dm_dl_updates_v1` 里该书的旧 `add` 不会被清，留下永远不会被刷新的「有更新」标记（刷新范围本就排除黑名单）。

**修改内容**：
- `@version` 4.7.10 → 4.8.0。
- 新增 `fetchNovelSnapshot(id)`：一次抓取返回 `{ id, status, chapters }`，复用已有的 `readDetailStatus` 与 `parseChaptersIn`（两者本就接收 `doc`，签名无需改动）。
- 新增 `refreshLibrary({ manual, scope })` 作为唯一刷新入口：
  - `scope: 'all'` = 已下载 ∪ 已收藏（保持旧「刷新状态」语义，项目约束不变）；
  - `scope: 'fav'` = 仅已收藏（旧「检查更新」语义）；
  - 两者都排除已拉黑，按 id 去重。
- 新增 `refreshInFlight` 单飞变量：同一时刻只允许一个刷新任务，重复调用直接复用进行中的 Promise。
- 新增手动连点保护：`dm_dl_updates_v1.lastManualAt` + 30 秒最小间隔，命中时提示「刚刚已刷新」而不重跑。自动检查不受此限制。
- 并发池改用已有的 `mapPool`，删除两份复制的 `CONC=4` 实现。
- 新增 `setRefreshBusy`（统一忙碌态与 `刷新中 N/M` 进度）、`showRefreshSummary`（一条汇总提示替代原两条 toast）。
- 汇总文案：`已刷新 N 本 · N 本有更新 · N 本已完结 · N 本失败`；标题在无更新时为「已是最新」，有更新时为「发现更新」。
- 删除 `fetchOneStatus` / `fetchStatusForIds` / `refreshLibraryStatus` / `fetchChapterLists` / `checkFavUpdates` / `notifyUpdates`，共约 150 行重复代码。
- UI：`#dm-dl-updates-btn` 与 `#dm-dl-status-refresh` 合并为 `#dm-dl-refresh-btn`，图标用 `ICONS.refresh`，标题「刷新状态与更新」。CSS 两条选择器合并为一条。
- `maybeAutoCheckUpdates` 改调 `refreshLibrary({ manual: false, scope: 'fav' })`，静默不弹汇总，仍然写 `lastCheckAt` 做 6 小时节流。
- `toggleBan` 在成功拉黑后删除该书在 `dm_dl_updates_v1.items` 中的记录，避免「有更新」残留。
- `ICONS.bell` 保留定义但暂无使用者（图标库的一部分，后续做「有更新」提示态可复用）。

**验证**：`node --check` 通过。jsdom 29 项断言全部通过：每本书只请求一次、覆盖历史∪收藏、状态与更新均正确写入、`add` 累加正确（基线 1005 → 最新 1010 得 delta 5）、并发三次调用仍只跑一轮、拉黑书被排除、`scope:'fav'` 只请求收藏、失败不影响其他书、30 秒内连点被节流、拉黑清理逻辑存在、汇总文案四段齐全。**未在真实站点验证**，`readDetailStatus` / `parseChaptersIn` 对真实页面的解析依赖既有实现（本次未改动）。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`@version`、`REFRESH_CONCURRENCY` / `REFRESH_MIN_GAP_MS` / `refreshInFlight`、`fetchNovelSnapshot`、`setRefreshBusy`、`showRefreshSummary`、`refreshLibrary`、书库标题栏 HTML、`buildSheet` 按钮绑定、`.busy` CSS、`maybeAutoCheckUpdates`、`toggleBan`
- `18mh/MODIFICATIONS.md`：项目约束补充「统一刷新入口」一条

### 2026-09-20 · 收藏 WebDAV 同步

**功能**：书库接入 webdev-component，仅同步收藏。

**修改内容**：
- 元数据：`@version` 4.0.0 → 4.1.0；`@require` webdev-component v1.3.2；`@connect *`。
- `createWebdev({ menu:false })`：收藏 `{items}` 载荷、GM 存储、`GM_xmlhttpRequest`。
- 书库标题栏云朵按钮打开库自带面板；下载后按 id 合并收藏并刷新书库/徽章。

**涉及文件与位置**：
- `18mh/18mh.user.js` 头、`ICONS.cloud`、书库 `.dm-dl-hd-acts`、`initWebdav` / `openWebdavPanel` / `mergeFavsFromPack`

### 2026-09-20 · 书籍黑名单标记

**功能**：按小说 id 打标拉黑；Dock 开关；书库 tab；WebDAV 与收藏一并同步。

**修改内容**：
- `@version` 4.1.0 → 4.2.0。
- `BAN_KEY` + Dock 禁书按钮 + 标题/列表卡「已拉黑」徽章（不隐藏卡片）。
- 书库第三 tab「已拉黑」；拉黑时取消收藏。
- WebDAV 载荷 v2 增加 `blacklist[]`；下载先合并收藏再合并黑名单，拉黑优先。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`toggleBan` / `injectTitleBadges` / `markListCards` / 书库 tab / `exportLibraryPayload`
- `docs/superpowers/specs/2026-09-20-18mh-book-blacklist-design.md`

### 2026-09-22 · 书目状态（连载/完结 + 更新时间）

**功能**：书库与站点列表卡展示书目状态与更新时间，书库提供刷新按钮。

**修改内容**：
- `@version` 4.2.0 → 4.3.0。
- 新增 `dm_dl_status_v1` 缓存；列表卡与详情页被动采集，同值不重写。
- 书库标题栏 ⟳ 按钮：并集(已下载∪已收藏) 去重、排除已拉黑，并发 4 抓详情页，带进度。
- 书库条目与列表卡显示「连载中/已完结」胶囊与更新时间。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`STATUS_KEY` / `recordStatus` / `readCardStatus` / `readDetailStatus` / `refreshLibraryStatus` / `markListCards` / `renderSheetBody` / `boot`
- `docs/superpowers/specs/2026-09-22-18mh-book-status-design.md`

### 2026-09-22 · 果核阅读器直连

**功能**：书库与站点书页跳转果核阅读器 `fixreader.vercel.app`。

**修改内容**：
- `@version` 4.3.0 → 4.4.0。
- 书库「已收藏/已下载」条目新增「阅读」按钮 → `?novel=<id>`（已拉黑不加）。
- 站点 Dock 新增书本按钮 → 有 id 用 `?novel=<id>`，否则 `?q=<书名>`。
- 新增 `READER_BASE` / `readerUrlById` / `readerUrlByQuery` / `openReader`、`ICONS.book`。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`READER_BASE` 段 / `ICONS.book` / `buildDockUI` / `renderSheetBody`
- `docs/superpowers/specs/2026-09-22-18mh-reader-link-design.md`

### 2026-09-22 · Dock 动作菜单（⋯）

**功能**：Dock 图标按钮过多/无标签 → 收藏/拉黑/阅读收进「⋯」气泡。

**修改内容**：
- `@version` 4.4.0 → 4.5.0。
- Dock 改为 `[主按钮][书库][⋯][收起]`；移除独立收藏/拉黑/阅读按钮。
- `⋯` 气泡：紧贴按钮下方 6px、右对齐、宽 78px（移动端 96px）；四项 收藏/拉黑/阅读/分享。
- 已收藏/已拉黑时行文字切换，`⋯` 高亮 + 红点；点击外部/Esc/滚动关闭。
- 新增 `ICONS.more` / `ICONS.share`、`copyText` / `shareNovel`。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`openDockMenu` / `closeDockMenu` / `buildDockMenuRows` / `syncMenuBtnState` / `shareNovel` / `buildDockUI`
- `docs/superpowers/specs/2026-09-22-18mh-dock-action-menu-design.md`

### 2026-09-22 · 修复：收藏状态配色 + 面板靠边溢出

**功能**：修两个 UI bug。

**修改内容**：
- `@version` 4.5.0 → 4.5.1。
- 收藏/拉黑恢复红色语义：菜单行图标按状态着色（已收藏粉红 / 已拉黑灰白），`⋯` 按钮已收藏时粉红高亮。
- `anchorPopoverToDock` 水平夹取 + 按 Dock 所在半屏切换锚定边，修复 Dock 贴左时面板溢出屏幕。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`anchorPopoverToDock` / `syncMenuBtnState` / `buildDockMenuRows` / Dock 菜单 CSS

### 2026-09-22 · 修复：章节页取到章节名当书名

**功能**：修 bug。

**修改内容**：
- `@version` 4.5.1 → 4.5.2。
- `getNovelTitle()` 优先读 `main[data-novel-info]` 的 `novel_title`（详情页/章节页都有），章节页不再把 `h1`（章节名）当书名。
- 影响：章节页收藏/拉黑的入库标题、分享文案、下载 TXT 文件名。
- 已存错的旧收藏条目不会自动修正，需重新收藏一次。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`readNovelTitleFromPage` / `getNovelTitle`

### 2026-09-22 · 列表卡阅读器入口

**功能**：站点列表页每张卡片封面底部加「📖 阅读」，一键进果核阅读器。

**修改内容**：
- `@version` 4.5.2 → 4.6.0。
- `markListCards` 对所有卡片（不限书库内）调用 `addReaderBar`。
- 新增 `.dm-dl-reader-bar` 样式与 `addReaderBar`；点击 `preventDefault` 不触发卡片跳转；重绘时清理。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`addReaderBar` / `markListCards` / 列表卡 CSS
- `docs/superpowers/specs/2026-09-22-18mh-list-reader-entry-design.md`

### 2026-09-22 · 列表卡阅读条改为悬停显示

**功能**：阅读条默认隐藏，悬停封面才滑出。

**修改内容**：
- `@version` 4.6.0 → 4.6.1。
- `.dm-dl-reader-bar` 默认 `opacity:0` + `translateY(100%)` + `pointer-events:none`；`.poster:hover` 显示。
- `@media (hover:none)` 触屏设备保持常显。

**涉及文件与位置**：
- `18mh/18mh.user.js`：列表卡 CSS

### 2026-09-22 · 收藏更新提醒

**功能**：收藏的连载书有新章时 toast + 书库红点提醒。

**修改内容**：
- `@version` 4.6.1 → 4.7.0。
- 新增 `dm_dl_updates_v1`（`lastCheckAt` + 每书 `maxId` 基线、`add` 未读新增数）。
- 检查范围仅收藏；并发 4 抓详情页对比最新章 id。
- 触发：进站延迟 3s 静默（6 小时阈值、每会话一次）+ 书库标题栏铃铛按钮。
- 提醒：toast 汇总 + 书库按钮红点 + 条目「有更新 +N」；打开书库先渲染再清标记。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`UPD_KEY` / `checkFavUpdates` / `fetchChapterLists` / `notifyUpdates` / `clearUpdateMarks` / `hasPendingUpdates` / `maybeAutoCheckUpdates` / `openSheet` / `renderSheetBody` / `buildDockUI`
- `docs/superpowers/specs/2026-09-22-18mh-fav-update-alert-design.md`

### 2026-09-22 · 修复：移动端列表阅读条不显示

**功能**：修 bug。

**修改内容**：
- `@version` 4.7.0 → 4.7.1。
- `.dm-dl-reader-bar` 改为**默认常显**，仅 `@media (hover:hover) and (pointer:fine)` 的桌面设备才悬停显示（原先靠 `@media (hover:none)` 兜底，移动端不可靠）。
- 新增 `readNovelIdFromPage()`：URL 解析不到书籍 id 时，回退读 `main[data-novel-info].novel_id` / 面包屑链接（预防性，`buildDockUI`、`boot` 已接入）。

**涉及文件与位置**：
- `18mh/18mh.user.js`：列表卡 CSS / `readNovelIdFromPage` / `buildDockUI` / `boot`

### 2026-09-22 · 修复：iOS 刷新后 WebDAV 账号丢失

**功能**：修 bug。

**修改内容**：
- `@version` 4.7.1 → 4.7.2。
- WebDAV `storage` 适配器由「仅 GM」改为 **GM + localStorage 双写**，读取优先 GM、回退 localStorage（JSON 串），与脚本其余存储（`saveJSON`/`loadJSON`）一致。
- 兼容旧数据：GM 里存的旧对象原样返回；同时 fire-and-forget 调用现代 `GM.setValue`。
- 原因：iOS Userscripts 上同步 `GM_setValue` 不可靠，只走 GM 导致设置刷新即丢。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`initWebdav` 的 `storage` 适配器

### 2026-09-22 · 加固：WebDAV 设置读取与双保险落盘

**功能**：修 iOS 上仍丢账号的问题。

**修改内容**：
- `@version` 4.7.2 → 4.7.3。
- `storage.get` 改为遍历 GM/localStorage 全部候选，**优先返回确实含 url/user/pass 的那份**，避免旧空值盖掉好值。
- `openWebdavPanel` 增加 `onSave`：面板保存时同步 `saveJSON('dm_dl_webdav_v1', s)`（与收藏同一条存储路径，iOS 已验证可用）。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`initWebdav` 的 `storage.get` / `openWebdavPanel`

### 2026-09-24 · 修复：点「阅读」当前页也被跳走

**功能**：修 bug。

**修改内容**：
- `@version` 4.7.3 → 4.7.4。
- `openReader`：`window.open(url, '_blank', 'noopener')` 按规范恒返回 `null`，原逻辑把「返回 null」误判为被拦截 → 又执行了 `location.href = url`，导致新窗口与当前页同时打开。
- 改为不带 `noopener` 打开、成功后手动 `w.opener = null`；仅当确实返回 null（真被拦截）才回退当前页。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`openReader`

### 2026-09-24 · 修复：下载进度整条闪烁 + Dock 转圈卡顿

**功能**：修两个下载期 UI bug。

**修改内容**：
- `@version` 4.7.4 → 4.7.5。
- `showToast`：glitch 撕裂动画改为仅在「由隐藏→显示」时播一次（`wasShown` 判断），进度类高频更新不重放。
- 下载进度不再每 tick `innerHTML` 重建：
  - 新增 `ensureMainProgress` / `setMainProgress`，`.dm-dl-prog`、`.dm-dl-spinner`、`.dm-dl-pct` 只建一次，之后只改 `style.width` 与文本 → spinner 动画不再重启、进度条过渡生效。
  - 新增 `setDotProgress`，折叠球百分比原地更新（原逻辑第二个 tick 起因查不到 svg 而冻结，顺带修掉）。
  - loading 开始时先 `setMainProgress(btn, 0)`，立即出现 spinner。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`showToast` / `ensureMainProgress` / `setMainProgress` / `setDotProgress` / `startDownload`

### 2026-09-24 · 修复：提示标题残留 glitch 重影

**功能**：修 bug。

**修改内容**：
- `@version` 4.7.5 → 4.7.6。
- glitch 的 `::before/::after` 是青/红错位副本；动画（.42s）结束后未摘类会留下重影。现在 `showToast` 播完后用 `glitchTimer` 在 460ms 移除 `.dm-dl-glitch`。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`showToast`

### 2026-10-18 · 修复：书库条目少时面板变矮

**功能**：修 bug。

**修改内容**：
- `@version` 4.7.6 → 4.7.7。
- PC 书库气泡原先 `height: auto`，已下载/已收藏/已拉黑任一 tab 为空或条目少时，面板会跟着内容缩到只剩标题和底栏。
- 改为固定 `height: min(62vh, 540px)`，并加 `min-height: min(360px, 62vh)`，避免视口较矮时被 min-height 撑出屏幕。
- `.dm-dl-body` 增加 `flex: 1 1 auto; min-height: 0`，空态和少条目时列表区撑满，多条目仍在体内滚动。三个 tab 共用同一面板，一起修好。
- 标签抽屉本身已是固定高度，不改。确认气泡内容短，保持自适应。

**涉及文件与位置**：
- `18mh/18mh.user.js`：PC `#dm-dl-sheet` 高度、`.dm-dl-body`

### 2026-10-18 · 列表卡拉黑封面与书名毛玻璃

**功能**：站点列表上，已拉黑的书单独遮封面和书名。

**修改内容**：
- `@version` 4.7.7 → 4.7.8。
- `markListCards` 命中黑名单时调用 `veilBannedCard`，不再插灰色「已拉黑」徽章。
- 封面（`.poster`，没有则退到图片父节点）铺一层 `.dm-dl-veil`，文案「已拉黑」。
- 书名（`h2`/`h3`）另铺一层 `.dm-dl-veil-title`，只糊字，不带动旁边徽章和行高。
- 更新时间、章节数留在玻璃外。层 `pointer-events: none`，点击仍进详情。
- 桌面悬停整张卡时两层淡出，方便确认是否拉错；触屏保持遮住。
- 重绘时清掉旧层，避免二次 boot 叠加。详情页标题徽章和书库「已拉黑」tab 仍显示原文。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`.dm-dl-veil` CSS / `veilBannedCard` / `markListCards`

### 2026-10-18 · 书库条目不再显示收藏时间

**功能**：书库三个 tab 的操作时间不再占一行。

**修改内容**：
- `@version` 4.7.8 → 4.7.9。
- `renderSheetBody` 去掉 meta 行的 `timeText`。PC 书库按钮占掉右侧后，这段完整本地时间会把标签行挤到按钮下方。
- 时间改挂到书名 `title`：已下载是「下载于」，已收藏是「收藏于」，已拉黑是「拉黑于」。悬停书名可见。
- 排序仍按 `time` 倒序。连载/完结、书目更新时间、「有更新 +N」留在 meta 行。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`renderSheetBody`

### 2026-10-18 · 书库操作按钮收窄

**功能**：给书名和标签多留宽度，减少 meta 换行。

**修改内容**：
- `@version` 4.7.9 → 4.7.10。
- `.dm-dl-item-acts` 间距 6px → 4px，按钮不收缩。
- `.dm-dl-mini` 水平内边距 12px → 7px。
- 条目左右间距 10px → 8px，左右内边距 12px → 10px。
- 三个按钮大约少占 40px，让给左侧书名和标签。

**涉及文件与位置**：
- `18mh/18mh.user.js`：`.dm-dl-item` / `.dm-dl-item-acts` / `.dm-dl-mini`

---

## 四、dock/docs/jav-code-scanner/（JCS 文档域）

### 项目约束（jav-code-scanner 文档域）

- 本目录只放 **jav-code-scanner（JCS）单项目文档**：架构说明、对外契约、设计规范。
- 跨两脚本协作的协议文档放 `dock/docs/integration/`；EMH 侧文档放 `dock/docs/enhanced-media-helper/`。
- 文档内引用其它目录文档一律用**相对路径**（如 `../integration/integration-emh-scanner.md`）。
- 文档头部必须标注对应的脚本版本号（如 v1.5.91），脚本改动推进时同步更新版本锚点。
- 改 `jav-code-scanner.user.js` 时，同一轮必须更新本目录里描述该行为的文档（通常是 `README.md`；契约语义变化时还包括 `jcs-extension-contract.md`），并回填本文件。不得只改代码。仓库级约束见根目录 `AGENTS.md`。

### 2026-10-17 · 扫描入口收进悬浮坞（JCS v1.5.92）

**功能**：有 PageDock 时，JCS 浮钮收进悬浮坞。开关控制整个扫描脚本。

**修改内容**：
- `@version` / `STYLE_VER` / `SCRIPT_VER` 1.5.91 → 1.5.92。
- `@require https://update.greasyfork.org/scripts/600709/PageDock.js`。
- 登记「扫描」。开关写入 `jcs_script_enabled_v1`。关闭后不建面板、不扫描；点菜单名字没有反应。没有悬浮坞时仍用原来的浮钮。
- CBox 轻量路径和 iframe 精简模式不进悬浮坞。

**涉及文件与位置**：
- `jav-code-scanner.user.js`：`joinPageDock`、`setScriptEnabled`、`boot`
- `docs/jav-code-scanner/README.md`：安装说明与版本锚点

### 2026-10-17 · 有悬浮坞时隐藏原扫描浮钮（JCS v1.5.93）

**功能**：有 PageDock 时，页面上不再显示原来的红色扫描按钮。

**修改内容**：
- `@version` / `STYLE_VER` / `SCRIPT_VER` 1.5.92 → 1.5.93。
- 检测到 `PageDock` 时给 `html` 加 `jcs-docked`，样式强制隐藏 `#jcs-fab`。
- 悬浮坞里的「扫描」直接打开面板，不再依赖点击原来的浮钮。

**涉及文件与位置**：
- `jav-code-scanner.user.js`：`html.jcs-docked #jcs-fab`、`openScanPanel`、`ensurePanel`
- 编码统一 UTF-8 **无 BOM**；中文正文，代码示例保留原格式。
- 契约类文档（如 jcs-extension-contract.md）是对外发布物：改动契约语义时必须同步核对宿主实现章节（§11）与 JCS 源码一致性。

### 2026-09-07 · 文档重组落位 + 契约文档迁入（新增）

**功能**：按项目分域整理 docs/，JCS 文档归入本目录。

**修改内容**：
- `architecture-jav-code-scanner.md` 由 `git mv` 自 `docs/` 迁入，文内 3 处交叉引用更新为相对路径（integration ×2、enhanced-media-helper ×1）。
- `jcs-extension-contract.md`（契约 v1）自 `docs/` 根迁入本目录，文内 1 处引用更新为 `../integration/integration-emh-scanner.md`。

**涉及文件与位置**：
- `docs/jav-code-scanner/architecture-jav-code-scanner.md`（迁移 + 引用修复 :106/:233/:270-272 区域）
- `docs/jav-code-scanner/jcs-extension-contract.md`（迁移 + 引用修复 §10 表格）

### 2026-09-07 · JCS 扩展宿主契约 v1（新增，自 docs/ 根迁入）

**功能**：JCS 对外扩展宿主标准约定（actions / styles / mounts 三类扩展点）。

**修改内容**：契约 v1 全文（273 行）：两种接入形态、manifest 规范、ctx 对象、match 语法、生命周期、安全须知、M3U8 提取器示例、v1 边界、宿主实现对照。

**涉及文件与位置**：`docs/jav-code-scanner/jcs-extension-contract.md`

**关联决策**：JavCodeKit 既有方法签名全部保留；内置 lib/shot 按钮维持 `EMH_API` 直连；宿主版本实施时 v1.5.72 → v1.5.73。

### 2026-09-07 · 扩展宿主实现（JCS v1.5.73）

**功能**：按契约 v1 实现 JCS 扩展宿主——第三方油猴库/脚本可注册 actions/styles/mounts 三类扩展点，受「扩展」tab 管控。

**修改内容**（全部在 `jav-code-scanner.user.js`）：
- 存储层：新增 GM key `JCS_EXT_KEY = 'jcs_extensions_v1'`（:76 区域）并入 `STORE_KEYS`；`loadExtensionSources` / `saveExtensionSources`（URL 列表 ≤20 条，http/https 校验）。
- 宿主核心（`hostMatchesPattern` 后新增）：`EXT_LIMITS` 校验表、`validateExtensionManifest`（契约 §4 全字段校验，mounts 强制 match）、`extCtx`（code/getCode/showToast/onCleanup）、`activateExtensionInstance` / `deactivateExtensionInstance`（styles 注入 `jcs-ext-style-{id}-{i}`、mounts 挂载、cleanup 逆序）、`registerExtension`（同 id 覆盖先 cleanup、URL 注入回填列表）、`unregisterExtension`、`isExtensionEnabled`、`setExtensionEnabled`（会话级开关：开=重激活/关=cleanup）、`bindExtSpaHook`（pushState/replaceState/popstate 600ms 防抖重放 mounts）、`injectExtensionScripts`（boot 尾串行 `<script async=false>` 注入、onerror 记 lastStatus）、`dispatchKitReady`（window + unsafeWindow 双 dispatch `jcs:kit-ready`）。
- 对外 API：`JavCodeKit.extensions = { register, unregister, list, isEnabled, setEnabled }`；挂载 kit 后（非 CBox 路径）调 `dispatchKitReady()`。
- 操作条：`buildCodeActions` 渲染扩展按钮（`data-act="ext:{id}:{act}"`、`EXT_DEFAULT_ICON` 缺省图标、沿用内置外观）；点击路由支持同步/ Promise 返回值（半透明防重复点击），`flashActDone` 复用内置 ✓ 反馈。
- 配置 UI：新增「扩展」tab（搜索源与备份之间）——扩展源列表（启用开关/删除/状态显示）、已注册扩展卡（会话级开关/卸载/能力统计）；`setConfigTab` 白名单与切换钩子、`renderExtensionsTab` / `bindExtensionsTab`。
- 版本：`@version` / `STYLE_VER` / `SCRIPT_VER` 三处 1.5.72 → 1.5.73。
- 契约文档同步：§5 showToast type 参数改为"保留参数"说明、§7 生命周期改「扩展」tab 会话级开关描述（与实现一致）。

**涉及文件与位置**：
- `jav-code-scanner.user.js`（:76 GM key、:486+ 宿主模块、:1268+ 点击路由、:6346/:6695 扩展 tab、:8900 setConfigTab、:9447+ 渲染函数、boot 尾部、kit 对象、三处版本号）
- `docs/jav-code-scanner/jcs-extension-contract.md`（§5/§7 与实现对齐修订）

**状态**：实现完成；验证 `node --check` / `git diff --check` / 31 项静态断言通过。

**trellis-check 复核修复（2×P2 + 3×P3）**：
- P2 扩展 tab 重渲染后控件失活 → `renderExtensionsTab` 末尾统一调 `bindExtensionsTab()`（幂等）。
- P2 操作条扩展按钮属性注入风险 → `data-act`/`title` 拼接全部 `escapeHtml`（icon 按契约原样插入）。
- P3 Promise rejection 补 `console.error`；P3 源列表 20 条上限改为预检 + 保存结果校验；P3 `_extReg` 注释与实际形状对齐。

**扩展源显示名预取（追加）**：
- 新增 `parseExtensionScriptMeta`（只扫前 8KB 元数据头取 `@name`/`@version`）与 `fetchExtensionMeta`（复用 `gmRequest`，15s 超时，失败返回 null）。
- 「扩展」tab 添加流程改为先拉取脚本头：取到名 → 入库 `{url, enabled, name, version}` 并 toast 显示名称；取不到 → 仍允许添加、列表显示主机名（toast 注明）。并发双检防重复入库。
- 源列表行显示改为「名称优先、主机名降级副标签」，加载失败标红；扩展注册成功后回填 `id`/`name`/`lastStatus='ok'`。
- 契约 §11 同步该行为说明。

**扩展源行复制链接 + 按钮右置（追加）**：
- 源列表行新增「复制」按钮（`copyText` 写剪贴板，成功/失败 toast）；按钮组（复制/删除/卸载）包进 `jcs-row-ops` 容器（`margin-left:auto` 右对齐，flex-shrink:0），「已注册扩展」行的卸载按钮同款右置。
- 新增 CSS `#jcs-cfg .jcs-row-ops`（:5003 区域）。

**状态标记生命周期修复（v1.5.74）**：
- Bug：`injectExtensionScripts` 的 `onerror` 持久化 `lastStatus='load-failed'`，但 `onload` 从不清除——历史失败过一次后即使后续加载成功，列表仍永远显示「加载失败」。修复：onload 成功时统一写 `{lastStatus:'ok', lastLoadAt}` 覆盖旧标记。
- 增强：新增 `_extInjectingUrl` 跟踪串行注入中的 URL，`registerExtension` 无显式 source 时自动归属（库脚本注册时不传 source，此前无法关联回 URL 列表，「已注册」状态显示不出来）。
- 版本 1.5.73 → 1.5.74（三处同步）。

**jcs-blacklist-row 布局重排（v1.5.74 追加）**：
- 行结构统一为「[开关] [主列双行：名称加粗 / 状态副行] [按钮组右置]」，新增 `.jcs-blacklist-main` 主列（flex:1，`code` 名称行 + `small` 状态行）。
- 四类行套用同结构：内置黑名单（副行「内置 · 不可移除」）、用户黑名单（副行「用户黑名单 · 失败自动加入」+ 删除）、扩展源（状态副行：已注册绿 `is-ok` / 加载失败红 `is-bad` / 未注册显示主机名；复制+删除）、已注册扩展（能力+来源副行 + 卸载）。
- CSS：行高 36→46px、padding 8px 12px、hover 边框反馈；`jcs-row-ops` 去掉 `margin-left:auto`（由主列 flex:1 顶开）；删除/卸载按钮加 `is-danger` 危险态 hover；`--jcs-ok`/`--jcs-danger` 语义色用于状态副行。

**备份包含扩展源（v1.5.75）**：
- `collectConfigBundle` 的 `global` 新增 `extensions: loadExtensionSources()`（URL/开关/名称/注册状态随备份走）。
- `importConfigBundle` 新增扩展源导入块：条目净化（URL http/https 校验、字段类型收敛）→ 按 URL 去重；merge 模式与现有列表拼接（现有条目开关状态保留）、replace 模式整体覆盖；导入后刷新「扩展」tab。
- 旧扁平格式接受条件补 `bundle.extensions`（仅含扩展源的备份也可导入）。
- WebDAV 上传/下载复用 export/import 链路，自动获得该能力；版本 1.5.74 → 1.5.75。

### 2026-09-07 · 源码使用指南 README + 脚本描述更新（v1.5.76）

**功能**：为源码使用者提供入口文档；脚本元数据描述补齐扩展宿主卖点。

**修改内容**：
- 新增 `README.md`（源码向）：文件地图 / 文档地图 / 开发基线（版本三处同步、验证三件套、CBox 隔离、修改协议）/ 扩展宿主开发（契约+skill+样例+宿主锚点）/ JavCodeKit 与存储键速览 / 已知事项（架构文档锚点滞后等）。
- `jav-code-scanner.user.js` `@description` 重写为使用者向功能枚举（扫描→搜索预览→字幕→高亮→番号库→扩展宿主→备份→JavCodeKit）；版本 1.5.75 → 1.5.76 三处同步。

**涉及文件与位置**：
- `docs/jav-code-scanner/README.md`（新建）
- `jav-code-scanner.user.js`（:4-5 元数据、:60-61 版本常量）

**状态**：`node --check` / 版本断言 / README 引用路径核对通过；架构文档（architecture-jav-code-scanner.md）锚点更新为独立待办。

**README 扩充为完整操作说明（追加）**：
- 新增 §2 使用者操作说明（安装 / 扫描搜索 / 操作条按钮依赖表 / 配置六 tab 逐 tab 操作 /
  扩展宿主完整操作流含三种状态副行与会话级开关语义 / 备份恢复 / 快捷键 / 故障排查表 7 条）。
- 新增 §3 开发者操作说明（改码流程五步 / 扩展开发 30 分钟上手 / Console 调试命令 /
  备份 bundle JSONC 结构示例 / 宿主实现锚点表）。
- 原 §4-5 保留为文件地图与已知事项；快捷键与 UI 文案均从源码核对（:1577 hotkeys、:1229 CODE_ACT_DEF、:6970-6972 预览模式）。

### 2026-09-10 · Trellis 卸载后死链清理（新增）

**功能**：Trellis 工作流框架已从项目卸载（`.trellis/` 整目录删除），修正本文档域内指向 `.trellis/spec/` 的失效引用。

**修改内容**：
- `architecture-jav-code-scanner.md` 删除 2 处死链：「主题系统」节末「详见 `.trellis/spec/frontend/design-system.md`」及「参考」节首条「视觉/交互约束的通用化约定见 `.trellis/spec/frontend/design-system.md`」。原 spec 内容随 Trellis 卸载移除，如需恢复可从 git 历史取回。
- 本目录 `MODIFICATIONS.md:55` 的「trellis-check 复核修复」为历史记录，保留不动。

**涉及文件与位置**：
- `docs/jav-code-scanner/architecture-jav-code-scanner.md`（:175、:269 两行删除）

**状态**：grep 全域无 `trellis` 存活引用（仅剩本文件与 `.opencode/skills/MODIFICATIONS.md` 的历史/卸载记录字样）

### 2026-10-17 · 停自动拉黑 + 新标签直接开窗（v1.5.89）

**功能**：missav / 123av 在「新标签」下点高亮不再只弹出番号提示；预览失败不再自动写入搜索源黑名单。

**修改内容**：
- `markProviderHostBlacklisted` 改为空操作，只返回域名。iframe 失败、CSP、HEAD 探测、GM 抓取失败、Cloudflare / 登录页仍走当次外链提示，但不再 `saveProviderBlacklist`。内置黑名单、已有用户名单、设置页手动添加/删除不变。
- `openSearch`：新标签模式且当前源不是强制 iframe 时，普通点击调用 `openExternalProvider`（同一次点击 `window.open` 当前源）。`opts.pick`（Shift+点击）才 `openProviderPicker`。大窗已开、`forceFull`、本页预览路径不变。
- 页内高亮 `bindCodeMarkClick`、自建链 `bindCodeLinkEl`、侧栏 chip 的 Shift 传 `pick: true`。选源按钮改为捕获阶段监听，避免站点在冒泡前截走 click。
- 文案：设置黑名单说明、用户黑名单副行、chip / 高亮 title、侧栏脚注、常规 tab 打开方式提示。

**涉及文件与位置**：
- `jav-code-scanner.user.js`（版本 1.5.88 → 1.5.89；`markProviderHostBlacklisted`；`openSearch`；`bindCodeMarkClick` / `bindCodeLinkEl` / `bindChipCopy`；`openProviderPicker` 源按钮绑定；黑名单与打开方式文案）
- `README.md`（版本表 v1.5.89）
- `docs/jav-code-scanner/README.md`（§2.2 点击行为、§2.8 黑名单排查）

### 2026-10-17 · 新标签改走 GM_openInTab（v1.5.90）

**功能**：v1.5.89 在 missav / 123av 仍只出番号提示。页面侧 `window.open` 会被站点更早的 click 处理或 COOP 吃掉。

**修改内容**：
- 增加 `@grant GM_openInTab`。`openUrlInNewTab` 优先走油猴开标签，失败再回退 `unsafeWindow.open`。
- `installEarlyCodeOpen` 在 boot 时挂 document 捕获监听，命中高亮后同步开标签，并 `stopImmediatePropagation`，避免站点先截走这次点击。
- 高亮自身的 shift 提前 return 去掉，Shift+点击仍传 `pick` 给选源面板。

**涉及文件与位置**：
- `jav-code-scanner.user.js`（版本 1.5.89 → 1.5.90；`@grant GM_openInTab`；`openUrlInNewTab`；`installEarlyCodeOpen`；`bindCodeMarkClick`）
- `README.md`（版本表 v1.5.90）

### 2026-10-17 · 新标签恢复先选源再打开（v1.5.91）

**功能**：撤回 v1.5.89/v1.5.90 的「一点高亮直接新开当前源」。新标签模式恢复原来的两步：点高亮出选源面板，点源名再打开网页。

**修改内容**：
- `openSearch` 在新标签模式重新只调用 `openProviderPicker`，不再直接 `openExternalProvider`。
- 删除 `installEarlyCodeOpen` 及其 boot 调用。高亮 / 自建链 / 侧栏 chip 的 Shift 直开分支和对应文案恢复。
- 保留 v1.5.89 的「失败不自动写黑名单」，以及 v1.5.90 的 `GM_openInTab`：选源按钮仍用它开标签，避免 missav / 123av 吃掉 `window.open`。

**涉及文件与位置**：
- `jav-code-scanner.user.js`（版本 1.5.90 → 1.5.91；`openSearch`；删除 `installEarlyCodeOpen`；点击文案）
- `README.md`（版本表 v1.5.91）
- `docs/jav-code-scanner/README.md`（§2.2）

### 2026-10-17 · v1.5.92 已撤回，停留在 v1.5.91

**功能**：用户手动把脚本退回 1.5.91。v1.5.92 的面板单击打开、`GM_openInTab(url, false)` 不保留。

**修改内容**：
- 脚本保持 1.5.91：面板「内」仍是单击复制、双击本页搜索；新标签仍是先选源再打开，`GM_openInTab` 继续传 `{ active: true, insert: true, setParent: true }`。
- 版本表改回 v1.5.91，避免文档超前于脚本。

**涉及文件与位置**：
- `jav-code-scanner.user.js`（维持 `@version` / `STYLE_VER` / `SCRIPT_VER` = 1.5.91）
- `README.md`（版本表 v1.5.91）

### 2026-10-17 · 文档对齐 v1.5.91，删除过时架构文档

**功能**：`docs/jav-code-scanner` 与当前脚本 v1.5.91 对齐，去掉无法再维护的行号架构文档。

**修改内容**：
- 删除 `architecture-jav-code-scanner.md`（锚点停在 v1.5.71 / 9983 行，未收录扩展宿主、选源面板、打开方式与黑名单变更）。
- `README.md` 版本锚点改为 v1.5.91；补侧栏「内」模式单击复制、双击搜索；备份示例版本、打开方式与黑名单锚点、文档地图同步。契约仍以 `jcs-extension-contract.md`（v1.1）为准，不改契约正文。
- 外部引用改指向 `docs/jav-code-scanner/README.md`：仓库 README、PROJECT-STATUS、EMH 架构、集成指南。

**涉及文件与位置**：
- `docs/jav-code-scanner/architecture-jav-code-scanner.md`（删除）
- `docs/jav-code-scanner/README.md`（§1 / §2.2 / §3.4 / §3.5 / §4 / §5）
- `README.md`、`PROJECT-STATUS.md`（文档地图）
- `docs/integration/integration-emh-scanner.md`、`docs/integration/MODIFICATIONS.md`
- `docs/enhanced-media-helper/architecture-enhanced-media-helper.md`

### 2026-10-17 · 仓库增加「改代码必须更新文档」约束

**功能**：把「每一次修改代码都要更新文档」写成仓库级约束，避免再出现代码已改、文档仍描述旧行为。

**修改内容**：
- 新建根目录 `AGENTS.md`：禁止自动提交、递增版本号、改代码必须同步更新对应用户向 / 开发向文档并回填 `MODIFICATIONS.md`。
- 根 `README.md`、`PROJECT-STATUS.md`、本目录 README 改码流程与本文件约束同步指向该规则。

**涉及文件与位置**：
- `AGENTS.md`（新建）
- `README.md`（开发工作流）
- `PROJECT-STATUS.md`（开发工作流速查）
- `dock/docs/jav-code-scanner/README.md`（§2.1 悬浮坞左右控件，2026-10-17）
- `docs/jav-code-scanner/MODIFICATIONS.md`（项目约束）

### 2026-12-26 · 每个搜索源可单独设置「内/新」打开方式（JCS v1.5.97）

**功能**：搜索源新增打开方式：内 = 本页预览，新 = 新标签打开；默认内。内优先：站点级实际为外部（手动选「新标签」或本站被判定禁嵌）且源也为「新」时才新标签打开，任一方为「内」走本页预览（站点禁嵌且源为内时仍按原有回退提示）。选源面板不显示各源的打开方式。

**修改内容**：
- `@version` / `STYLE_VER` / `SCRIPT_VER` 1.5.96 → 1.5.97。
- 搜索源数据新增 `openMode`（`embed` = 内 / `external` = 新，默认 `embed`）；新增 `normalizeProviderOpenMode` / `providerOpenModeLabel`；`normalizeProvider`、`DEFAULT_PROVIDERS`、配置导出的 providers、`JavCodeKit.DEFAULT_PROVIDERS` 同步；旧配置/旧备份缺字段按内处理。
- 设置 → 搜索源：表单新增「打开方式」下拉（内 · 本页预览（默认）/ 新 · 新标签打开），支持编辑回填、清空重置、保存与 Enter/Esc；源列表标签显示「预览方式 · 内/新」；工具条补充内优先说明。
- 打开逻辑：新增 `providerOpensExternal(p)`（`openMode === 'external'` 且 `preferExternalSearch()` 为真才算新标签）；选源面板点源按内/新分支（内 → 设置当前源、关闭面板并 `runPopupSearch` 本页打开；新 → `openExternalProvider`）；大窗内换源与窗内搜索同规则（`runPopupSearch` 遇外部源转新标签；设置入口用 `forcePreview` 保留弹窗设置可达）；`openSearch` 在站点级外部时一律先出选源面板，去掉原 `forceIframe` 短路以免源设「新」被强制 iframe 忽略；`loadFrame` 的 `skipEmbed` 改为 `metaBlock || (!o.forceEmbed && !forceIframe && (isHostFrameBlocked() || (userExt && providerExternal)))`，站点手动新标签时源设内仍允许嵌入，`forceIframe` / `forceEmbed` 与禁嵌/CSP 回退逻辑不变。
- 站点级入口流程不变（内 → 直接本页；外部/自动禁嵌 → 先出选源面板）；大窗「外链」与预览失败回退里的源按钮仍是显式新标签入口。
- 选源面板按钮保持原样，不显示内/新；按钮 title 恢复为源备注或「打开搜索」。
- 文案：`chipTitleText`、`codeLinkTitle`、面板脚注、常规 tab 打开方式提示、`openSearch` 注释改为按源内/新打开与内优先。

**验证**：
- `node --check dock/jav-code-scanner.user.js`、`git diff --check` 通过。
- 临时 Node 静态断言 38 项全部通过：版本三处、`normalizeProviderOpenMode` 默认内、`normalizeProvider` 含 `openMode`、导出/导入默认、表单回填/重置/保存/键盘、列表标签、`providerOpensExternal` 双条件、选源面板与大窗换源分支、`openSearch` 移除 `forceIframe` 短路、`runPopupSearch` 外部源转新标签与 `forcePreview` 设置入口、`loadFrame` skipEmbed、选源面板不显示打开方式（无角标、无 open-mode title/aria-label）、文案与文档锚点。
- 未验证：未在浏览器/真机验证选源面板与表单的视觉、真实 iframe 加载与新标签打开行为。

**涉及文件与位置**：
- `dock/jav-code-scanner.user.js`：版本三处、`DEFAULT_PROVIDERS`、`normalizeProviderOpenMode` / `providerOpenModeLabel` / `normalizeProvider`、`openProviderPicker`、`renderProviders`、`providerOpensExternal`、`openSearch`、`runPopupSearch`、`loadFrame`、`collectConfigBundle`、`chipTitleText` / `codeLinkTitle` / `renderPanelMeta` / `syncConfigGeneralUi`、`renderConfigList`、表单三个函数、`JavCodeKit.DEFAULT_PROVIDERS`
- `dock/docs/jav-code-scanner/README.md`：§1 / §2.2 / §2.4 / §3.4 / §3.5 / §4 / §5
- `README.md`：dock 版本表
- `dock/docs/page-dock.md`：接入表扫描版本
- `dock/docs/integration/integration-emh-scanner.md`：版本锚点
- `MODIFICATIONS.md`：本条目；并解决 stash pop 冲突（保留 2026-10-29 PageDock v1.3.9 与 2026-12-21 EMH v3.7.19 两条记录）

### 2026-12-30 · 搜索源打开方式新增「跟随（外部）」并改为源级优先（JCS v1.5.98）

**功能**：每个搜索源的打开方式由两档改为三档：内（始终本页预览）、新（始终新标签打开）、跟随（外部）（跟随站点级有效设置：手动「新标签打开」或本站被判定禁嵌 / 页面 CSP 时新标签，否则本页预览）；默认内。源级设置优先于站点级，取代 2026-12-26 条目的「内优先」规则。按用户要求，「跟随（外部）」只在 设置 → 搜索源 的打开方式下拉里出现；站点级「常规」tab 仍只有「本页预览 / 新标签打开」两档；选源面板仍不显示各源打开方式。

**修改内容**：
- `@version` / `STYLE_VER` / `SCRIPT_VER` 1.5.97 → 1.5.98。
- `normalizeProviderOpenMode` 接受 `embed` / `external` / `follow`，其余回落 `embed`；`providerOpenModeLabel` 返回 内 / 新 / 跟随（外部）。
- `providerOpensExternal(p)`：`external` → true（不再看站点级）；`follow` → `preferExternalSearch()`；`embed` → false。`normalizeProvider`、配置导出的 providers、导入、`JavCodeKit.DEFAULT_PROVIDERS` 继续透传 `openMode`；内置源与旧配置默认内。
- 设置 → 搜索源：`#jcs-fopen` 新增 `<option value="follow">跟随（外部）</option>`（排在「新」后）；编辑回填、清空回默认内、保存回退支持三档；工具条、源列表标签（title 去掉「内优先」）、站点级卡片说明与三支 `cfg-open-hint` 同步改为三档与源级优先表述；站点级仍只有两个按钮。
- 打开链路（保留原分支结构，适配新语义）：`openSearch` 站点级外部先出选源面板、站点级内部直接 `runPopupSearch`；`runPopupSearch` 遇 `providerOpensExternal` 转新标签（源设新时站点级内部也直接新标签）；选源面板点击与大窗换源按源三档打开；设置入口 `forcePreview` 保留。
- `loadFrame`：`wantsExternal = providerOpensExternal(p)`，`skipEmbed = metaBlock || (!o.forceEmbed && !forceIframe && (wantsExternal || isHostFrameBlocked()))`；站点手动新标签时源设内仍允许嵌入，源设新不再嵌入，follow 跟站点级；新增源设新且站点未禁嵌时的中性回退提示；保留 `forceIframe` / `forceEmbed` / 黑名单 / GM fetch / 回退按钮行为。
- 文案同步：`chipTitleText` / `codeLinkTitle` / `renderPanelMeta` 去掉「按源 内/新」「本页搜索」等旧表述；标题清理正则由「点击在本页搜索」改为「点击打开搜索」；`syncConfigGeneralUi` 的 `cfg-open-hint`、站点级卡片说明、`openSearch` / `runPopupSearch` 注释按三档与源级优先改写。
- 文档：`dock/docs/jav-code-scanner/README.md`（§1 / §2.2 / §2.4 / §3.4 / §3.5 / §4 / §5：三档规则、源级优先、跟随（外部）只在搜索源设置、选源面板不显示、版本 1.5.98）、根 `README.md`（版本与描述）、`dock/docs/page-dock.md` / `dock/docs/integration/integration-emh-scanner.md` 版本锚点。

**验证**：
- `node --check dock/jav-code-scanner.user.js`、`git diff --check` 通过。
- 临时 Node 静态断言 27 项全部通过（不落盘）：版本三处 1.5.98、三值 normalize 与 label、`providerOpensExternal` 新语义（external 无视站点、follow 随 `preferExternalSearch`、embed false）、表单三选项与站点级两按钮、`loadFrame` 新 `skipEmbed` 与 external 中性回退、选源面板/大窗换源/`runPopupSearch`/`openSearch` 分支、导出/`JavCodeKit.DEFAULT_PROVIDERS`、旧「内优先」/「本页搜索」文案清除、选源面板无角标、文档版本与三档说明一致。（实现者另有 18 项断言通过。）
- 未验证：未在浏览器/真机验证三档下拉渲染、选源面板与大窗点击后的新标签/本页行为、CSP/禁嵌回退、`forcePreview` 设置入口在 external 源下的表现。

**涉及文件与位置**：
- `dock/jav-code-scanner.user.js`：版本三处、`normalizeProviderOpenMode` / `providerOpenModeLabel` / `providerOpensExternal`、`loadFrame`（`skipEmbed`、回退提示）、`chipTitleText` / `codeLinkTitle` / `renderPanelMeta` / `syncConfigGeneralUi`、`openSearch` / `runPopupSearch` 注释、设置源表单 `#jcs-fopen`、源列表标签与工具条、标题清理正则（约 3111 / 3149 / 5068）
- `dock/docs/jav-code-scanner/README.md`
- `README.md`
- `dock/docs/page-dock.md`
- `dock/docs/integration/integration-emh-scanner.md`
- `MODIFICATIONS.md`：本条目

---

## 五、dock/docs/enhanced-media-helper/（EMH 文档域）

### 项目约束（enhanced-media-helper 文档域）

- 本目录只放 **Enhanced_Media_Helper（EMH）单项目文档**：架构说明、功能设计（如 standalone 模式）。
- 与 JCS 的协作协议放 `dock/docs/integration/`；JCS 侧文档放 `dock/docs/jav-code-scanner/`。
- 文档内引用其它目录文档一律用**相对路径**（如 `../integration/integration-emh-scanner.md`）。
- 文档头部必须标注对应脚本版本号（如 v3.7.2+），脚本版本推进时同步更新版本锚点与行号基准。
- 编码统一 UTF-8 **无 BOM**；中文正文，代码示例保留原格式。
- EMH 对外 API 以 `EMH_API`（mountPublicApi）为准；对外契约变更须同步核对 `docs/integration/integration-emh-scanner.md` 的 API 参考表。

### 2026-09-07 · 文档重组落位（迁移）

**功能**：按项目分域整理 docs/，EMH 文档归入本目录。

**修改内容**：
- `architecture-enhanced-media-helper.md` 由 `git mv` 自 `docs/` 迁入，文内 3 处交叉引用更新为相对路径（standalone 同目录、integration、jav-code-scanner 各 1 处）。
- `standalone-mode.md` 由 `git mv` 自 `docs/` 迁入（文内无外部引用，未改动内容）。

**涉及文件与位置**：
- `docs/enhanced-media-helper/architecture-enhanced-media-helper.md`（迁移 + 引用修复 :187-189 区域）
- `docs/enhanced-media-helper/standalone-mode.md`（纯迁移）

### 2026-12-21 · EMH 番号条目新增演员字段（v3.7.19）

**功能**：番号库每个条目可以记录参演演员，支持多个演员：详情抽屉逐个显示演员并可在详情内编辑；列表行显示演员；搜索也匹配演员名。

**修改内容**：
- 脚本 `dock/Enhanced_Media_Helper.js`：`@version` 与 `EMH_API.version` 3.7.18 → 3.7.19；`CODE_LIBRARY.normActors` / `setActors`、`init` 演员自愈、`add` / `markItem` / `importData`、`ItemRow`、`DetailDrawer`、`editActors`、搜索过滤与占位文案、`EMH_API.addCode` / `setActors`（详见二、dock/ 同条记录）。
- 本目录文档：`architecture-enhanced-media-helper.md` 版本锚点改 v3.7.19，版本策略补记、数据模型补 `actors: string[]` 并新增「演员字段（v3.7.19）」说明；`standalone-mode.md` 能力覆盖补「演员编辑」。
- `dock/docs/integration/integration-emh-scanner.md` 更新版本锚点与 API 参考表；`dock/docs/page-dock.md` 更新番号库版本锚点；根 `README.md` 更新 dock 版本表。

**验证**：`node --check dock/Enhanced_Media_Helper.js` 通过；临时 Node 演员数据层 18 项断言全部通过。**未在浏览器验证** UI 渲染与编辑交互。

**涉及文件与位置**：
- `dock/docs/enhanced-media-helper/architecture-enhanced-media-helper.md`：版本锚点、版本策略、数据模型、演员字段
- `dock/docs/enhanced-media-helper/standalone-mode.md`：能力覆盖
- `dock/docs/integration/integration-emh-scanner.md`：版本锚点、API 参考表
- `dock/docs/page-dock.md`：番号库版本锚点

### 2026-10-07 · 修复 javgg featured 列表链接不可点击（同步架构文档版本）

**功能**：修 bug 后同步文档版本锚点。

**修改内容**：
- `architecture-enhanced-media-helper.md` 头部版本锚点 `v3.7.2（约 4640 行）` → `v3.7.4（约 4746 行）`；版本策略补记 3.7.4 修复 `emh-javgg-controls` 溢出被相邻卡片覆盖不可点击。

**涉及文件与位置**：
- `docs/enhanced-media-helper/architecture-enhanced-media-helper.md`（:3 版本锚点、:24 版本策略）

### 2026-10-17 · JCS 架构引用改到使用指南

**功能**：JCS 行号架构文档已删除，本目录仅改交叉引用，不改 EMH 架构正文。

**修改内容**：
- `architecture-enhanced-media-helper.md` 参考节的 scanner 链接改为 `../jav-code-scanner/README.md`。

**涉及文件与位置**：
- `docs/enhanced-media-helper/architecture-enhanced-media-helper.md`（参考节）
- 对应脚本改动见根目录 `Enhanced_Media_Helper.js`（该目录无 MODIFICATIONS.md）

### 2026-10-07 · 面板新增「未标记」筛选 tab（EMH v3.7.5）

**功能**：番号库面板的筛选 tab 由「全部 / 关注 / 已看 / 回收站」扩展为含「未标记」，补齐此前只能逐个看状态标签、无法集中处理未标记番号的缺口。

**修改内容**：
- 脚本 `Enhanced_Media_Helper.js`（根目录，无独立 MODIFICATIONS.md）：
  - 数据层新增 `CODE_LIBRARY.getUnmarked()`，口径为 `status !== 'favorite' && status !== 'watched'`——与 `STATUS_TEXT`/`StatusTag` 对缺失或未知 `status` 兜底显示「未标记」一致，避免旧数据/外部导入条目在关注、已看、未标记三栏都查不到；
  - 面板接线：`unmarkedList` 数据源 + `currentFilter === 'unmarked'` 列表路由、空态文案「暂无未标记番号」、`EMPTY_ICONS.unmarked` 标签形图标、`tabDefs` 新增 `{f:'unmarked', label:'未标记'}`（置于「已看」与「回收站」之间）；
  - 样式：`.emh-panel-tabs` 增 `overflow-x: auto` + 隐藏滚动条，tab 按钮增 `flex-shrink: 0; white-space: nowrap`，防止第五个 tab 在窄面板/移动端挤压换行；
  - 版本：`@version` 3.7.4 → 3.7.5，`EMH_API.version` '3.7.3' → '3.7.5'（对外 API 表面未变：`exportData(filter)` 白名单本就含 `unmarked`）。
- 本目录文档：`architecture-enhanced-media-helper.md` 头部版本锚点 → v3.7.5（约 4759 行）、概述第 1 条补「未标记」、版本策略补记 3.7.5。

**验证**：
- `node --check Enhanced_Media_Helper.js` 通过；
- 临时接线/谓词校验脚本（提取脚本内真实 `getUnmarked` 实现后执行）：未标记集合 = `unmarked` + 缺失 status + 未知 status 条目，且与关注/已看构成全部条目的无重叠划分；tab 顺序、空态、图标、导出白名单、版本两处同步均通过（脚本用后即删）。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`（`:3` 版本、`:200-205` `getUnmarked`、`:2464` `EMPTY_ICONS.unmarked`、`:3746` 列表路由、`:3800` 空态、`:3823` tabDefs、`:4085-4091` tab 栏样式、`:4638` `EMH_API.version`）
- `docs/enhanced-media-helper/architecture-enhanced-media-helper.md`（`:3`、`:10`、`:24`）

**已知遗留**：架构文档里的行号锚点从 v3.7.4 起已整体滞后。2026-10-17 起以函数名为准，不再用行号定位。

### 2026-10-17 · 番号库入口收进悬浮坞（EMH v3.7.6）

**功能**：页面上已有 `PageDock` 时，番号库不再单独放右下角按钮。

**修改内容**：
- `@version` 与 `EMH_API.version` 3.7.5 → 3.7.6。
- `createToggleButton` 检测到 `PageDock.register` 时登记「番号库」，点击调用 `showPanel`。独立页和没有悬浮坞时仍创建原来的按钮。
- 架构文档版本锚点改为 v3.7.6，版本策略补记本次行为。行号地图未重标。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：`createToggleButton`、`@version`、`EMH_API.version`
- `docs/enhanced-media-helper/architecture-enhanced-media-helper.md`：版本锚点与版本策略

### 2026-10-17 · 悬浮坞改为本地库引用（EMH v3.7.7）

**功能**：番号库通过 `@require` 引入悬浮坞库，不再依赖另一个独立启用的用户脚本。

**修改内容**：
- `@version` 与 `EMH_API.version` 3.7.6 → 3.7.7。
- 元信息增加 `@require file:///D:/source/javuser/page-dock.user.js`。
- `createToggleButton` 先 `PageDock.mount()`，再 `register`。登记走解析到的 `dockApi`，不假设它一定挂在 `unsafeWindow`。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：元信息、`createToggleButton`

### 2026-10-17 · 悬浮坞开关控制整个番号库脚本（EMH v3.7.15）

**功能**：开关不再只关面板，而是停掉番号库脚本的页面功能。

**修改内容**：
- `@version` 与 `EMH_API.version` 3.7.14 → 3.7.15。
- 状态写入 `emh_script_enabled`。关闭后不再跑站点注入；已注入的状态点和 javgg 控件通过 `html.emh-script-off` 隐藏，面板关闭。
- 再打开时重新执行站点注入。独立页不受这个开关影响。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：`setScriptEnabled`、`main`、`createToggleButton`、核心样式

### 2026-10-17 · 关闭后点番号库无反应（EMH v3.7.16）

**功能**：脚本关闭后，点悬浮坞里的番号库名字不会重新打开。

**修改内容**：
- `@version` 与 `EMH_API.version` 3.7.15 → 3.7.16。
- 菜单 `onClick` 在 `scriptEnabled` 为假时直接返回。重新启用只走开关。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：`createToggleButton`

### 2026-10-17 · 番号库开关收进悬浮坞（EMH v3.7.14）

**功能**：悬浮坞菜单里的番号库可以打开和关闭面板。

**修改内容**：
- `@version` 与 `EMH_API.version` 3.7.13 → 3.7.14。
- 登记时提供 `onToggle`：开调用 `showPanel`，关调用 `hidePanel`。
- 订阅 `PanelStore`，面板从其它入口打开或关闭时同步开关状态。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：`createToggleButton`

### 2026-10-17 · 改用 Greasy Fork 悬浮坞库（EMH v3.7.9）

**功能**：番号库引用已发布的 PageDock 库，不再依赖本地文件或独立启用。

**修改内容**：
- `@version` 与 `EMH_API.version` 3.7.8 → 3.7.9。
- `@require https://update.greasyfork.org/scripts/600709/1965283/PageDock.js`。
- 登记前调用 `PageDock.mount()`。线上库是 v1.3.1，不调用 `mount()` 不会画出图标。

**涉及文件与位置**：
- `Enhanced_Media_Helper.js`：元信息、`createToggleButton`

---

## 六、dock/docs/integration/（跨脚本协议文档域）

### 项目约束（integration 文档域）

- 本目录只放**跨脚本协作协议**：当前仅 JCS ⇄ EMH 集成指南；后续新增跨项目协议（如扩展宿主与第三方库的双向协议细则）放此处。
- 单项目内部设计不得放本目录——JCS 文档去 `dock/docs/jav-code-scanner/`，EMH 文档去 `dock/docs/enhanced-media-helper/`。
- 协议文档必须写明**双向版本锚点**（如 scanner v1.5.71+ / EMH v3.7.2+），任一侧 API 变更时同步更新版本锚点与 API 参考表。
- 文档内引用其它目录文档一律用**相对路径**（如 `../jav-code-scanner/README.md`）。
- 编码统一 UTF-8 **无 BOM**；中文正文。
- 引用完整性：本文档的 API 参考表与两侧架构文档、两侧源码 `mountPublicApi` / kit 暴露段必须三方一致。

### 2026-09-07 · 文档重组落位（迁移）

**功能**：按项目分域整理 docs/，跨脚本协议文档归入本目录。

**修改内容**：
- `integration-emh-scanner.md` 由 `git mv` 自 `docs/` 迁入，文内 3 处交叉引用更新为相对路径（jav-code-scanner、enhanced-media-helper、standalone 各 1 处）。

**涉及文件与位置**：
- `docs/integration/integration-emh-scanner.md`（迁移 + 引用修复 :132-134 区域）

### 2026-10-17 · JCS 架构文档删除后改引用

**功能**：JCS 行号架构文档已删除，本目录交叉引用改到使用指南。

**修改内容**：
- `integration-emh-scanner.md` 相关文件中的 scanner 架构链接改为 `../jav-code-scanner/README.md`。
- 本文件约束示例路径同步。

**涉及文件与位置**：
- `docs/integration/integration-emh-scanner.md`（相关文件）
- `dock/docs/integration/MODIFICATIONS.md`（约束示例）

### 2026-10-17 · 版本锚点对齐

**功能**：集成指南头部改为当前脚本版本。

**修改内容**：
- 头部版本从 scanner v1.5.71 / EMH v3.7.2 改为 scanner v1.5.94 / EMH v3.7.17。
- 说明悬浮坞不改变 `EMH_API`。

**涉及文件与位置**：
- `dock/docs/integration/integration-emh-scanner.md`

---

## 七、docs/superpowers/（设计 spec）

### 项目约束

- 只放设计 spec（`specs/`），不放实现代码。
- 编码 UTF-8 无 BOM。

### 2026-09-20 · 18mh 书籍黑名单 spec

**功能**：记录 18mh 黑名单标记设计。

**涉及文件**：`docs/superpowers/specs/2026-09-20-18mh-book-blacklist-design.md`

### 2026-10-18 · 18mh 黑名单列表毛玻璃

**功能**：spec 与实现对齐：列表卡改为封面、书名各自毛玻璃，不再写「不半透明」。

**涉及文件**：`docs/superpowers/specs/2026-09-20-18mh-book-blacklist-design.md`

### 2026-09-22 · 18mh 书目状态 spec

**功能**：记录 18mh 书目状态（连载/完结 + 更新时间）设计。

**涉及文件**：`docs/superpowers/specs/2026-09-22-18mh-book-status-design.md`

### 2026-09-22 · 18mh 阅读器直连 spec

**功能**：记录 18mh 果核阅读器直连设计。

**涉及文件**：`docs/superpowers/specs/2026-09-22-18mh-reader-link-design.md`

### 2026-09-22 · 18mh Dock 动作菜单 spec

**功能**：记录 18mh Dock ⋯ 动作菜单设计。

**涉及文件**：`docs/superpowers/specs/2026-09-22-18mh-dock-action-menu-design.md`

### 2026-09-22 · 18mh 列表卡阅读器入口 spec

**功能**：记录 18mh 站点列表卡「📖 阅读」入口设计。

**涉及文件**：`docs/superpowers/specs/2026-09-22-18mh-list-reader-entry-design.md`

### 2026-09-22 · 18mh 收藏更新提醒 spec

**功能**：记录 18mh 收藏更新提醒设计。

**涉及文件**：`docs/superpowers/specs/2026-09-22-18mh-fav-update-alert-design.md`

---

## 八、.opencode/skills/（项目级 skills）

### 目录约束

- 本目录是**项目级 skills**（opencode 平台加载，frontmatter `name` + `description`）；新增业务 skill 不得覆盖/修改其他 skill 目录。
- skill 命名 kebab-case；SKILL.md 正文为可执行工作流（模板/清单/常见坑），不留占位符。
- 引用项目内文档一律相对仓库根写明路径（如 `dock/docs/jav-code-scanner/jcs-extension-contract.md`）。

### 2026-09-07 · jcs-build skill（新增，原名 jcs-extension-dev 后更名）

**功能**：把「为 JCS 扩展宿主写扩展」的方法论沉淀为可加载 skill，供后续会话在用户要求写 JCS 扩展/改造油猴脚本接入时直接调用。

**修改内容**：
- 新建 `.opencode/skills/jcs-build/SKILL.md`（原目录名 `jcs-extension-dev`，按用户要求更名）：宿主环境事实（两种形态/GM 可用性）、manifest 模板与校验规则、ctx 对象、三保险握手模板、生命周期要点表 + 5 条常见坑、参考实现指引（契约 §9 M3U8 示例 + `tools/test-extension.js`）、7 步自测验收清单、宿主侧排障锚点。

**涉及文件与位置**：
- `.opencode/skills/jcs-build/SKILL.md`（新建）

### 2026-09-07 · Jable 实时预览扩展改造（新增参考实现）

**功能**：把「Jable 3年前视频也支持时间条实时预览」（greasyfork 581315）改造成契约 v1 mounts 型扩展，作为第二个参考实现。

**修改内容**：
- 新建 `tools/jable-live-preview.extension.js`（manifest id `jable-live-preview`，`match: ['*.jable.tv']`）：原 boot 轮询搬进 `mount(ctx)`；路径判断 `/videos/` 移入 mount 内（宿主 match 只到 host）；state 全部移入 mount 闭包支持宿主 SPA 重放；UI/样式 id 改 `jcs-ext-{id}` 前缀；新增总 `ctx.onCleanup`——boot 重试 timer、seek throttle、`hls.destroy()`、进度条事件监听（具名引用可解绑）、fullscreenchange/beforeunload、预览 box 与样式标签全量清理。
- 官方 VTT 检测跳过、HLS 取流、节流 seek 等原逻辑不变；`@match` 放宽为 `https://jable.tv/*`（非视频页 mount 空转），形态 A/B 共用一份代码。

**涉及文件与位置**：
- `tools/jable-live-preview.extension.js`（新建，~600 行）

**状态**：`node --check` + 契约断言（前缀/onCleanup 全量/握手）通过；未提交。

**关联**：规范源 `dock/docs/jav-code-scanner/jcs-extension-contract.md`（契约 v1）；宿主实现 JCS v1.5.73。

### 2026-09-10 · Trellis 卸载（移除 trellis-* skills）

**功能**：应用户要求完整卸载 Trellis 工作流框架。

**修改内容**：
- 删除本目录下全部 trellis-* 技能（trellis-before-dev / trellis-brainstorm / trellis-break-loop / trellis-check / trellis-update-spec / trellis-channel / trellis-meta / trellis-session-insight / trellis-spec-bootstrap）及 references 子目录；jcs-build 与本文件不受影响。
- 同步移除：`.trellis/` 整目录、`.opencode/` 下 trellis 的 agents/plugins/commands/lib/package.json/node_modules/package-lock.json/.gitignore、项目根 `AGENTS.md`；全局 CLI `@mindfoldhq/trellis` 已 `npm uninstall -g`。
- 目录约束一节原「trellis-* 并列」条款随之失效，已改写。

**涉及文件与位置**：本目录 9 个 trellis-* 技能目录（删除）；`.opencode/skills/MODIFICATIONS.md`（本条记录 + 约束改写）

**状态**：未提交，git 可查（全部为删除记录，可从历史恢复）

---

## 九、websiteTool/（网页对象工具库）

### 目录约束

- 本目录是**源码 + 构建管线**：`src/**`（19 个共享作用域模块）、`styles/*.css`（构建时生成 `src/ui/styles.gen.js`）、`meta.header.js`（元数据模板）、`build.mjs`（零依赖构建脚本）、`package.json`（版本与脚本）。
- 产物 `dist/网页对象工具库.user.js` 是 Greasy Fork 发布物，**已入库**（用户可直接安装，无需构建环境）。`.gitignore` 里对 `websiteTool/dist/` 做了目录级放行例外，其它目录的 `dist/` 仍被忽略。
- **版本号唯一来源是 `package.json` 的 `version`**：`build.mjs` 读它并写入产物头部；`meta.header.js` 的 `@version` 只是占位，构建时被覆盖。升级用 `npm run version:bump` 后 `npm run build`，不要手工改多处。
- 改样式须改 `styles/*.css` 再重建（不要直接改 `src/ui/styles.gen.js`，它是 AUTO-GENERATED），并遵守仓库滚动条规范（现状合规：`scrollbar-color: … transparent` + webkit track 显式透明，无 `color-scheme` 陷阱）。
- **注入 CSS 一律走 `adoptStyleSheet()`（`src/utils/gm.js`）**，不要直接 `createElement("style")`：严格 CSP 站点（`style-src 'self'`，如 hills.im）会丢弃内联 `<style>`（含 Shadow DOM 内的），只有 CSSOM 构造样式表能生效。
- 构建零依赖（仅 Node 内置模块），无 `node_modules` / lock 文件。

### 2026-10-29 · 严格 CSP 站点样式失效修复（hills.im），版本 0.4.7

**功能**：工具 UI 的样式注入改为 CSSOM 构造样式表（`new CSSStyleSheet()` + `adoptedStyleSheets`），修复在 `style-src 'self'` 站点上"悬浮按钮不出现、面板文字裸堆在页面左上角"的故障。

**问题**：hills.im 响应头为 `content-security-policy: default-src 'self'; …; style-src 'self'`（无 `unsafe-inline` / nonce / hash）。内联 `<style>` 走 `style-src` 校验，被整份丢弃：元素能插入 DOM，但 `style.sheet === null`，一条规则都不生效；**Shadow DOM 内的 `<style>` 同样被丢**。原来的注入路径三处全部命中：
- `src/main.js` 的 `gm.addStyle(style_page)` → `gm.js` 的 `injectStyle()`（`<style>`）
- `src/ui/host.js` 给 `shadowRoot` 追加的两个 `<style>`（`style_default` / `style_refine`）
- `gm.addStyle()` 优先调用的 `GM_addStyle` 同样是往页面插 `<style>`，在严格 CSP 下同样失效

表现为宿主 `#cores-ppk-root` 无 `position:fixed`、无尺寸，shadow 内一切无样式 → 工具栏不渲染，`管理规则`/`远程规则` 等面板的文本以裸 DOM 顺序堆在页面左上角；控制台报 `Applying inline style violates the following Content Security Policy directive 'style-src 'self''`。

**实测边界（在 hills.im 真实页面用 CDP 探测，非推断）**：
| 方式 | 严格 CSP 下结果 |
|---|---|
| 插入 `<style>`（页面级 / Shadow 内） | ❌ `style.sheet === null`，样式不生效 |
| `setAttribute('style', '…')` | ❌ 属性写入但不生效 |
| `el.style.prop = …` / `el.style.cssText = …` / `el.style.setProperty()` | ✅ 生效（CSSOM 不经过 CSP 解析器） |
| `new CSSStyleSheet()` + `document/shadowRoot.adoptedStyleSheets` | ✅ 生效（不受 `style-src` 约束） |
| 改写已构造样式表内的 `rule.style.*` | ✅ 生效 |

**修改内容**：
- `src/utils/gm.js`：新增 `canAdoptStyle(target)` 与 `adoptStyleSheet(target, css)`（`target` 为 `document` 或 `ShadowRoot`），优先构造样式表并 `adoptedStyleSheets = [...现有, sheet]` 追加（不覆盖站点自建表），失败或浏览器不支持时回落到 `<style>`。`gm.addStyle()` 改为**先**走 `adoptStyleSheet(document, …)`，再退 `GM_addStyle`、`injectStyle`（顺序调整：原来是 `GM_addStyle` 优先，在严格 CSP 站点上会把唯一次机会浪费在被拦的路径上）。
- `src/ui/host.js`：shadow 初始化处两个 `document.createElement("style")` 改为 `adoptStyleSheet(uiShadow, style_default)` / `adoptStyleSheet(uiShadow, style_refine)`，保持 default → refine 的层叠顺序。
- 未改动：`el.style.xxx = …` 一类动态几何（工具栏拖拽/吸附、取选高亮框、浮动菜单定位、`hide` 动作的 `display:none`、复制用的 textarea）实测在严格 CSP 下正常工作，按"改动范围最小化"保持原样。
- 版本 0.4.6 → 0.4.7（`package.json` 为唯一来源，`meta.header.js` 占位同步），重新构建产物。
- 文档：`websiteTool/README.md` 新增「样式注入与严格 CSP」一节；根 `README.md` 版本表 v0.4.6 → v0.4.7。

**验证**（本地起 Node 静态服务器，把 hills.im 的 HTML/CSS 反向代理到 `http://127.0.0.1:8899/hills` 并回放真实 CSP 头 `style-src 'self'`，再用 CDP 注入产物）：
- 复刻环境自检：该页内联 `<style>` 的 `sheet === null`、注入 CSS 不生效 —— 与 hills.im 真实页面行为一致（真实页同样探测确认，且 header 有 `style-src 'self'`）。
- 修复后：`document.adoptedStyleSheets.length = 1`、`shadowRoot.adoptedStyleSheets.length = 2`、shadow 内残留 `<style>` 元素 0 个。
- 宿主 `position: fixed`、`pointer-events: none`；工具栏 rect `44×44`，距右/下各 20px（清空 `ppk:toolbarPos` 后实测 `921,636`，视口 `1000×700`/clientWidth `985`）；图标 svg `18×18`。
- 面板背景 `rgb(255,252,248)`、`position: fixed`、圆角 `16px`；点击工具栏 → 菜单 `260×229 @ (690,399)`、背景/边框正常；点「管理规则」→ 面板 `classList` 含 `visible`、`pointer-events: auto`、`427×656`。
- shadow 内无遗留裸文本节点，`static` 定位的面板数 0（旧故障的"文字堆左上角"不再出现）。
- 页面自身无副作用：注入前后 207 个页面元素的 display/position/尺寸/颜色等计算样式零差异；`scrollHeight` 保持 6770。
- `node --check dist/网页对象工具库.user.js` 通过；产物 0.4.7 / 19 模块 / 154.6 KB。

**未验证**：
- 未在真机 Tampermonkey 里安装 0.4.7 到 https://hills.im/zh-hans/ 实跑（本机浏览器无法从该页回环取脚本，改用同源同 CSP 的反向代理复刻验证）；Tampermonkey 沙箱内访问 `document.adoptedStyleSheets` 属标准 DOM 属性，预期一致，但未实测。
- 未验证老浏览器（无 `adoptedStyleSheets`，如 Safari < 16.4）上的回落路径实际观感——该路径等同旧行为，在严格 CSP 站点上仍会失效（无更优解）。
- 未提交。

**涉及文件与位置**：
- `websiteTool/src/utils/gm.js`：`canAdoptStyle()`、`adoptStyleSheet()`（新增，位于 `injectStyle()` 之前）、`gm.addStyle()` 注入顺序
- `websiteTool/src/ui/host.js`：`getUIShadow()` 内 shadow 初始化分支
- `websiteTool/package.json`、`websiteTool/meta.header.js`、`websiteTool/dist/网页对象工具库.user.js`：版本 0.4.7
- `websiteTool/README.md`：新增「样式注入与严格 CSP」；构建示例版本号
- `README.md`：仓库构成表 websiteTool 行版本号

### 2026-10-27 · 重新应用 src 构建管线，版本统一 0.4.6，dist 入库

**功能**：websiteTool 恢复为 `src/` 模块树 + 零依赖构建管线；版本号收敛到 `package.json` 单一来源并统一为 0.4.6；构建产物纳入 git。

**背景**：2026-10-26 曾做过一次同样的工程化（见下条），当时被要求整体回退。此后目录结构实际已重新演进为 `src/` + `styles/` + `build.mjs`，但 git 仍只跟踪旧单文件路径 `websiteTool/网页对象工具库.user.js`（磁盘已无此文件），且 `.gitignore` 的 `dist/` 规则导致产物无法入库。

**问题**：版本号散在 4 处且互不一致——`package.json` 0.4.4、`meta.header.js` 0.4.4、`build.mjs` 硬编码默认值 0.4.3、README 示例 0.4.4，而产物已是 0.4.6。`build.mjs` 不读 `package.json`，所以「改 package.json 就生效」的直觉是错的。

**修改内容**：
- `build.mjs`：`VERSION` 改为 `process.env.PPK_VERSION || PKG.version`，从 `package.json` 读取；删除硬编码 `"0.4.3"`。`PPK_VERSION` 保留为临时覆盖通道。
- `package.json`：`version` 0.4.4 → 0.4.6。
- `meta.header.js`：`@version` 0.4.4 → 0.4.6（仅占位，构建时被覆盖）。
- `websiteTool/README.md`：构建示例版本改 0.4.6，并补一段「版本号以 package.json 为唯一来源」的说明。
- `.gitignore`：新增 websiteTool 例外段。注意父目录被忽略时 `!file` 不生效，必须先放行目录层级，最终写法为 `!websiteTool/` → `!websiteTool/dist/` → `!websiteTool/dist/**`。已实测：该产物可 `git add`，而 `dock/dist/` 等其它 `dist/` 仍被忽略。
- git 索引：`git rm --cached websiteTool/网页对象工具库.user.js`，移除磁盘已不存在的旧路径跟踪。
- 根 `README.md`：websiteTool 行改为指向 `dist/网页对象工具库.user.js`，版本 0.4.3 → 0.4.6，并说明源码在 `src/`、产物已入库。
- 重新执行 `node build.mjs` 生成产物（0.4.6，153.0 KB，19 模块）。

**验证**：
- `node build.mjs` 输出 `version: 0.4.6`，产物头部 `@version 0.4.6`，156,693 bytes。
- `node --check dist/网页对象工具库.user.js` 通过。
- 产物完整性：19 个 `// --- src/` 模块分隔注释齐全；`RulesManager` / `Toolbar` / `RulesPanel` / `PopupPanel` / `style_default` 等关键符号均存在。
- `git add --dry-run` 可加该产物；`dock/dist/x.js` 与 `websiteTool/node_modules/x.js` 仍被忽略。

**未验证**：未在浏览器实际安装运行该产物；未提交 push。

**涉及文件与位置**：
- `websiteTool/build.mjs`：`VERSION` 计算
- `websiteTool/package.json`：`version`
- `websiteTool/meta.header.js`：`@version`
- `websiteTool/README.md`：开发一节
- `websiteTool/dist/网页对象工具库.user.js`：重新构建
- `.gitignore`：新增 websiteTool 段
- `README.md`：仓库构成表 websiteTool 行

### 2026-10-26 · 工程化尝试：拆分 src 模块树 + esbuild 构建管线（**当次已回退，后于 2026-10-27 重新应用**）

**功能**：把 v0.4.3 单文件产物（154 KB，内含 `// src/...` 模块边界注释的 esbuild bundle）还原为 `src/` 源码模块树 + esbuild 构建管线，产物与原版做了 AST 级等价验证；随后应用户要求删除本次 websiteTool/ 全部改动，脚本与目录结构还原为单文件状态。

**回退内容**：
- 还原 `网页对象工具库.user.js`（自字节级基线备份，SHA256 与工程化前一致：`7EFA2875…63FFE7`）
- 删除本次新增：`src/**`（19 个源文件）、`scripts/{build,verify-statements,smoke}.mjs`、`package.json`、`package-lock.json`、`node_modules/`、`README.md`、`.tmp/`（基线备份与抽取 CSS）
- 协议文件同步去失真：`AGENTS.md`（撤回「唯一构建管线例外」条款，小节九与文档落点改为单文件脚本表述）、根 `README.md`（仓库构成表与工作流回退）、本文件「全仓库项目约束」回退、索引行中性化；根 `README.md` 的一处协议指引修正（「改任何目录前先读根 MODIFICATIONS.md 对应小节」，指向已废除的子目录 MODIFICATIONS.md 制）保留

**保留的方法论结论**（若未来重做工程化，直接照此执行，可少走弯路）：
- 原 bundle 是 esbuild 产物（IIFE + 模块面包屑注释）；可按边界注释机械拆为 ~19 个 ESM 模块，CSS 逐字节抽出为 3 个 .css 文件（text loader 注入）。
- 等价验证用「minify 归一化后逐 token diff」不可行（不同源标识符池导致压缩名不同），正确做法是 **AST 语句多重集比对**（acorn，顺序无关），归一化四类打包器差异：`void 0`≡`undefined`、单 quasis 模板串≡字符串、CSS 默认导入名 `style_xxx_default`≡`style_xxx`、esbuild 避免遮蔽全局 `confirm` 的局部重命名。
- 关键构建参数：`--tree-shaking=false`（保留 `eventFromUI` 死代码，对齐原版）；`target: es2020`（es2018 会把 `catch {}` 降级展开）；`isSafeUrl` 双份定义会被 esbuild 改名 `isSafeUrl2`（原版两模块共享函数声明），须单点导出；`legal-comments=inline` 只保留 bang/license 注释，**普通中文注释会被任何版本 esbuild 剥离**——注释真相必须在 src 源文件。
- jsdom 冒烟可行且有效（GM 桩 + shadow DOM 断言），基线 11/12 项（「ppk:rules 未写入」在全新页面预期失败）。

**状态**：当次已按要求回退为原始两文件；**2026-10-27 该工程化被重新应用并保留**（见上条），目录现为 `src/` + `styles/` + `build.mjs` + `dist/`，产物已入库。

---
