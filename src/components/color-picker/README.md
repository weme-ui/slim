# Color Picker

选颜色。点色块打开面板，里面有色域、色相、透明度和 hex / RGB。值是 hex 字符串。可以单独用，也可以放进 `FormField`。有 `FormField` 时，hex 输入框会拿到字段的 `id` / `name`。当前面板会挂上，但动画 `opacity` 可能停在 `0`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add color-picker
```

## Usage

## Props

| 属性           | 说明                                                                              | 类型                                                                                        | 默认值   |
| -------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------- |
| `modelValue`   | 受控颜色；可用 `v-model`。锚点色块和 hex 文案读的是它。内部会写成 hex             | `string`                                                                                    | —        |
| `defaultValue` | 初始颜色。源码会 `watch` 它并 `normalizeColor`。未绑 `v-model` 时锚点可能先是空的 | `string`                                                                                    | `'#f00'` |
| `size`         | 锚点色块尺寸                                                                      | `'sm' \| 'md' \| 'lg'`                                                                      | `'sm'`   |
| `radius`       | 圆角                                                                              | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`                                            | `'md'`   |
| `disabled`     | 是否禁用；未传时用 FormField Context。锚点加 `is-disabled`                        | `boolean`                                                                                   | —        |
| `content`      | 透传至内部 `Popover` 的内容定位                                                   | `Omit<PopoverContentProps, 'as' \| 'asChild'> & Partial<EmitsToProps<PopoverContentEmits>>` | —        |
| `portal`       | 透传至内部 `Popover` 的 Portal                                                    | `Partial<PopoverPortalProps>`                                                               | —        |
| `dismissible`  | 是否允许点外部或按 `Escape` 关闭面板                                              | `boolean`                                                                                   | —        |
| `reference`    | 定位参考元素；透传至内部 `Popover`                                                | `HoverCardTriggerProps['reference']`                                                        | —        |
| `class`        | 声明的额外 class；当前模板未使用                                                  | `any`                                                                                       | —        |
| `ui`           | 覆盖 slots 样式                                                                   | `Partial<ColorPickerStyleSlots>`                                                            | —        |

`ui` 可覆盖：`anchor` / `anchorSwatch` / `anchorText` / `container` / `colorAreaWrapper` / `colorArea` / `colorAreaThumb` / `sliderWrapper` / `sliderSwatchWrapper` / `sliderSwatch` / `sliders` / `slider` / `sliderTrack` / `sliderThumb` / `fieldWrapper` / `field` / `fieldInput`。

`*.style.ts` 的 `defaultVariants.size` 是 `'md'`。组件 `withDefaults` 把 `size` 设成 `'sm'`，运行时以 `'sm'` 为准。

## Events

| 事件                | 说明                                                          | 参数             |
| ------------------- | ------------------------------------------------------------- | ---------------- |
| `update:modelValue` | 颜色变更（含 `v-model`）。值为 hex                            | `value: string`  |
| `update:open`       | 面板开关变更；由内部 `Popover` 转发                           | `value: boolean` |
| `close:prevent`     | `dismissible` 为 `false` 时，点外部或按 `Escape` 被拦住后触发 | —                |

`change` 写在 emits 类型里，当前实现没有触发。

## Slots

| 插槽      | 说明                                                    |
| --------- | ------------------------------------------------------- |
| `default` | 锚点文案。作用域参数：`{ value }`。未提供时显示当前 hex |

## Accessibility

锚点是可点击的 `div`，打开内部 `Popover`。面板里用 Reka UI `ColorArea`、`ColorSlider`、`ColorField`、`ColorSwatch`。色域拇指 `role="slider"`，带 `aria-valuenow` / `aria-valuemin` / `aria-valuemax`。色相和透明度滑条拇指同样是 `role="slider"`。`ColorSwatch` 是 `role="img"`。hex 输入框绑定 FormField 的 `id` / `name`。内容节点 `data-slot` 默认是 `color-picker`。

`disabled` 目前只给锚点加样式，没有传到内部色域、滑条和输入框。

### Keyboard Interactions

| Key                        | Description                      |
| -------------------------- | -------------------------------- |
| `ArrowLeft` / `ArrowRight` | 色域水平方向（饱和度）增减       |
| `ArrowUp` / `ArrowDown`    | 色域垂直方向（亮度）增减         |
| `PageUp` / `PageDown`      | 色域按更大步进调整亮度           |
| `Home` / `End`             | 色域按更大步进调整饱和度         |
| `ArrowLeft` / `ArrowRight` | 水平滑条调整当前通道             |
| `Home` / `End`             | 滑条跳到通道最小 / 最大值        |
| `ArrowUp` / `ArrowDown`    | 颜色输入框增减当前通道           |
| `Escape`                   | 关闭面板（`dismissible` 为真时） |
