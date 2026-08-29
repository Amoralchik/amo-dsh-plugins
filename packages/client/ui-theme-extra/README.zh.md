# @deepseek-ai/dsh-client-ui-theme-extra

[English](README.md) | 中文

扩展主题包:一个浏览器插件,将十一套额外调色板以 override-layer 主题的形式注册进 `ctx.theme` —— [Rosé Pine](https://rosepinetheme.com/) Main(`rose-pine-main`)与 Dawn(`rose-pine-dawn`,`colorScheme: 'light'`;Moon 由 [ui-theme-rose-pine](../ui-theme-rose-pine/README.zh.md) 单独提供,即 `rose-pine`)、[Tokyo Night](https://github.com/tokyo-night/tokyo-night-vscode-theme)(`tokyo-night`)与 Storm(`tokyo-night-storm`)、[Dracula](https://draculatheme.com/)(`dracula`)、[Ayu](https://github.com/ayu-theme) Dark/Mirage/Light(`ayu-dark`、`ayu-mirage`、`ayu-light`),以及全部四种 [Catppuccin](https://catppuccin.com/) 风味(`catppuccin-latte`、`catppuccin-frappe`、`catppuccin-macchiato`、`catppuccin-mocha`)。每个主题都是纯粹的 alias-token 映射——每个取值都是调色板上的 hex 色阶或其半透明色调——通过共享的 `defineTheme` 辅助函数(`src/client/tokens/palette.ts`)投射到 `--dsw-*` 变量上,该函数把任意语义调色板映射为 ui-theme-rose-pine 所建立的同一套 token 表面。本包不新增任何主题语义:注册、解析、快照与 `theme/change` 事件都属于 [ui-theme](../ui-theme/README.zh.md)。

选择通过本包自己的 Host settings 命名空间 `ui-theme-extra` 持久化(`active: string` 记录所选主题 id,未选择时为 `''`,由 node 半端在组合了 settings provider 时注册)。浏览器半端在每次变更时把主题偏好镜像进该字段——选中本包任意主题写入其 id,切回任何内置偏好时写入 `''` 并在 `fallback` 字段记录所选内置项——并在激活时(或收到后续的 Host 端推送时,使第二个浏览器窗口经由共享文档收敛)当选择仍然存在时重新应用所记录的主题;收到其他窗口清除操作的窗口会让步于所记录的 fallback。ui-theme 的对应采纳逻辑从不会让持久的内置文档覆盖这个活跃的第三方选择,这正是调色板在每次 settings 写入触发的镜像波中保持稳定的原因。销毁顺序很关键:注册表销毁会把活跃偏好重置回默认值,而本插件在销毁其注册之前就标记 teardown,使该重置永远无法以空选择覆盖用户的选择;因此 HMR 坍缩会保留选择,下一次激活时恢复它。与所有第三方主题一样,本包的条目是进程内注册表成员:它们从不跨越 ui-theme 的内置 settings schema,预插件加载页保持 ui-theme 的 light/dark/system 引导,只有在浏览器插件树激活之后才应用调色板。

选择界面是每个系列一行 General-settings 行(slot `settings.general.item`,id 为 `appearance-rose-pine`、`appearance-tokyo-night`、`appearance-dracula`、`appearance-ayu`、`appearance-catppuccin`,order 12–16——紧接在 ui-theme-rose-pine 的 Moon 行 order 11 之下),每行为每个变体渲染一个选择方块。每个方块的三点色板携带该变体自己的字面 error/warn/success 色阶,因此即使在其他主题激活时,每个方块也能预览自己的调色板。

## 模型体验

无,本插件管理的是浏览器颜色偏好;这里没有任何内容会进入模型请求。

#### KV Cache 影响

无;本包既不组装也不发送 provider 请求。

## 已知限制与暂缓工作

- **加载页闪烁** —— 预插件引导仅内嵌内置的 light/dark/system 语义,因此当本包主题被持久化时,重新加载后的最初几帧会渲染回退调色板,直到插件树激活。
- **缺少 Tokyo Night Day** —— 仅注册了 Night 与 Storm;上游的 Day(浅色)变体可以带着自己的调色板与主题 id 加入同一行。
