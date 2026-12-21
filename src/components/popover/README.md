---
dependencies:
  - motion-v
---

# Popover

点一下或悬停，旁边浮出一块内容。默认点击打开，基于 Reka UI `Popover`。`mode` 为 `hover` 时改用 `HoverCard`。开关动画走 `motion-v`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add popover
```

## Usage

## Props

| 属性            | 说明                                                                                           | 类型                                                                                        | 默认值    |
| --------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------- |
| `open`          | 受控开关；可用 `v-model:open`                                                                  | `boolean`                                                                                   | —         |
| `defaultOpen`   | 会转发到 Root。内部用本地 `open` 做 `v-model:open`，初始是 `false`，所以这项目前打不开浮层     | `boolean`                                                                                   | `false`   |
| `modal`         | 声明自 Reka `PopoverRoot`。`click` 模式当前未转发；`hover` 模式会转发，但 `HoverCard` 没有这项 | `boolean`                                                                                   | `false`   |
| `unmountOnHide` | 声明自 Reka `PopoverRoot`。当前未转发                                                          | `boolean`                                                                                   | `true`    |
| `mode`          | `click` 用 `Popover`，`hover` 用 `HoverCard`                                                   | `'click' \| 'hover'`                                                                        | `'click'` |
| `openDelay`     | 打开延迟毫秒。默认 `0`。`click` 模式会转发，但 `Popover` 不用它；`hover` 模式当前未转发        | `number`                                                                                    | `0`       |
| `closeDelay`    | 关闭延迟毫秒。默认 `0`。转发情况与 `openDelay` 相同                                            | `number`                                                                                    | `0`       |
| `content`       | 透传至内容层。默认 `side: 'bottom'`、`sideOffset: 6`、`collisionPadding: 6`                    | `Omit<PopoverContentProps, 'as' \| 'asChild'> & Partial<EmitsToProps<PopoverContentEmits>>` | —         |
| `arrow`         | 为真时渲染箭头；对象则透传至 Arrow                                                             | `boolean \| Omit<PopoverArrowProps, 'as' \| 'asChild'>`                                     | `true`    |
| `portal`        | 透传至 Portal                                                                                  | `Partial<PopoverPortalProps>`                                                               | —         |
| `reference`     | 定位参考元素；透传至 Trigger / Anchor                                                          | `HoverCardTriggerProps['reference']`                                                        | —         |
| `dismissible`   | 为 `false` 时拦住点外部和 `Escape`，并触发 `close:prevent`                                     | `boolean`                                                                                   | `true`    |
| `size`          | 内容区内边距                                                                                   | `'sm' \| 'md' \| 'lg'`                                                                      | `'md'`    |
| `asChild`       | 合并到触发器 / 锚点子元素上渲染（Reka UI composition）                                         | `boolean`                                                                                   | `false`   |
| `class`         | 触发器和锚点的额外 class                                                                       | `any`                                                                                       | —         |
| `ui`            | 覆盖 slots 样式（`content` / `arrow`）                                                         | `Partial<PopoverStyleSlots>`                                                                | —         |

## Events

| 事件            | 说明                                                                    | 参数             |
| --------------- | ----------------------------------------------------------------------- | ---------------- |
| `update:open`   | 开关变更（含 `v-model:open`）                                           | `value: boolean` |
| `close:prevent` | `dismissible` 为 `false` 时，点外部、焦点离开或按 `Escape` 被拦住后触发 | —                |

## Slots

| 插槽      | 说明                                                                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `default` | 触发器。作用域参数：`{ open }`。有默认插槽或 `reference` 时才渲染 Trigger                                                                                         |
| `anchor`  | 自定义定位锚点。仅 `click` 模式且提供该插槽时渲染。作用域参数：有 `close` 时为 `{ close }`。配合外部 `v-model:open` 时，浮层会挂上，但动画 `opacity` 可能停在 `0` |
| `content` | 浮层内容。作用域参数：有 `close` 时为 `{ close }`。`hover` 模式没有 `close`                                                                                       |

## Accessibility

`click` 模式基于 Reka UI `Popover`。触发器默认是 `button`，带 `aria-haspopup="dialog"`、`aria-expanded`、`aria-controls`。内容 `role="dialog"`，`aria-labelledby` 指向触发器。触发器 `data-slot="popover-trigger"`，锚点 `data-slot="popover-anchor"`。

`hover` 模式基于 Reka UI `HoverCard`。触发器默认是 `a`。`HoverCard` 没有 Anchor，这时 `anchor` 插槽不会渲染。

### Keyboard Interactions

| Key               | Description                                                   |
| ----------------- | ------------------------------------------------------------- |
| `Enter` / `Space` | `click` 模式且触发器为原生 `button` 时切换开关                |
| `Escape`          | 关闭浮层；`dismissible` 为 `false` 时改为触发 `close:prevent` |
