# @deepseek-ai/dsh-client-ui-theme-rose-pine

[English](README.md) | 中文

Rosé Pine 主题插件：一个浏览器插件，把 [Rosé Pine Moon](https://rosepinetheme.com/) 配色以覆盖层主题（`id: 'rose-pine'`，`colorScheme: 'dark'`）注册进 `ctx.theme`，并拥有它的选择界面。主题本身是一张纯别名 token 映射——每个值都取自配色的十五个色阶或其半透明色调——在主题支撑当前偏好时由 ui-layout 的 presenter 投影到 `--dsw-*` 变量上；映射未覆盖的 token 保持 ui-theme 样式表中可读的深色默认值。本包不添加任何主题语义：注册、解析、快照与 `theme/change` 事件全部归 [ui-theme](../ui-theme/README.zh.md) 所有。

选择通过本包自己的 Host 设置命名空间 `ui-theme-rose-pine`（`active: boolean`，node 半侧在设置服务被组装时注册）持久化。浏览器半侧在每次变更时把主题偏好镜像进该标志——选择 Rosé Pine 写入 `active: true`，切回任何内建偏好时写入 `false` 并以 `fallback` 字段记录所选的内建项——并在激活时（或稍后 Host 侧推送到达时，让第二个浏览器窗口经由共享文档收敛）在标志成立期间重新应用主题；收到他人清除标志的窗口会让位到该记录的回退项。ui-theme 侧的采纳则绝不让持久的内建文档覆盖这个仍存活的第三方选择，这正是配色在每次设置写入触发的镜像波次中保持稳定的原因。销毁顺序很重要：注册表销毁会把活跃偏好重置为默认值，而本插件在销毁自身注册**之前**先立起 teardown 标志，使该重置永远不会把 `active: false` 覆盖到用户的选择上；因此 HMR 崩塌会保留选择，下一次激活将其恢复。与所有第三方主题一样，Rosé Pine 是进程内的注册表条目：它不跨越 ui-theme 的内建设置 schema，插件树激活前的加载页也维持 ui-theme 的浅色/深色/跟随系统引导，待浏览器插件树激活后才应用配色。

General 设置行（槽位 `settings.general.item`，id `appearance-rose-pine`，order 11——紧随 ui-theme 的外观行之下）渲染一枚带三个重叠色点的选择方块。色点走 state-error/warn/success 别名而非字面颜色，因此主题激活时色点恰好预览 Rosé Pine 的点缀色，其余时候跟随当前配色。

## 模型体验

无。该插件管理的是浏览器配色偏好；这里没有任何内容进入模型请求。

#### KV Cache 影响

无；该包既不组装也不发送提供方请求。

## 已知限制与暂缓事项

- **加载页闪烁**：插件树激活前的引导只承载内建的浅色/深色/跟随系统语义，因此在 Rosé Pine 持久化的前提下，刷新后的最初几帧先渲染回退配色，待插件树激活后才切换。
- **仅一种配色变体**：映射只编码 Moon 变体；上游的 base（更暗）与 dawn（浅色）变体各自需要独立的主题 id，且浅色变体无法复用这个仅深色的定义。
