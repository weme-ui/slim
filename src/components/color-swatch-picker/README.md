# Color Swatch Picker

从一组色块里选一个。值是字符串，可以是主题色名，也可以是 `#` / `rgb(` 这类原始色。可以单独用，也可以放进 `FormField`。基于 Reka UI `RovingFocusGroup`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add color-swatch-picker
```

## Usage

## Props

| 属性                        | 说明                                                                       | 类型                                   | 默认值         |
| --------------------------- | -------------------------------------------------------------------------- | -------------------------------------- | -------------- |
| `as`                        | 根节点渲染为的元素或组件（Reka UI `Primitive`）                            | `AsTag \| Component`                   | `'div'`        |
| `asChild`                   | 合并到子元素上渲染（Reka UI composition）                                  | `boolean`                              | `false`        |
| `colors`                    | 色块列表。主题色名会解析成 `var(--{color}-9)`；`'default'` 走回退色        | `string[]`                             | `[]`           |
| `type`                      | `'default'` 的回退色：`'accent'` 用 `--text`，`'neutral'` 用 `--neutral-9` | `'accent' \| 'neutral'`                | `'accent'`     |
| `modelValue`                | 受控选中值；可用 `v-model`                                                 | `string`                               | —              |
| `defaultValue`              | 非受控初始选中值                                                           | `string`                               | —              |
| `orientation`               | 布局与漫游方向                                                             | `'horizontal' \| 'vertical'`           | `'horizontal'` |
| `size`                      | 尺寸                                                                       | `'sm' \| 'md' \| 'lg'`                 | `'md'`         |
| `dir`                       | 阅读方向（影响水平漫游）；未传时继承 `ConfigProvider`                      | `'ltr' \| 'rtl'`                       | —              |
| `loop`                      | 键盘漫游到尽头时是否循环                                                   | `boolean`                              | `false`        |
| `currentTabStopId`          | 当前焦点项 id（可 `v-model`）                                              | `string \| null`                       | —              |
| `defaultCurrentTabStopId`   | 非受控模式下的初始焦点项 id                                                | `string`                               | —              |
| `preventScrollOnEntryFocus` | 入口聚焦时是否阻止把焦点项滚进视口                                         | `boolean`                              | `false`        |
| `id`                        | 控件 `id`；未传时回退到 FormField Context                                  | `string`                               | —              |
| `name`                      | 控件 `name`；未传时回退到 FormField Context                                | `string`                               | —              |
| `required`                  | 是否必填；会与 FormField Context 的 `required` 合并                        | `boolean`                              | —              |
| `disabled`                  | 是否禁用整组；会与 FormField Context 的 `disabled` 合并                    | `boolean`                              | —              |
| `invalid`                   | 是否无效；会与 FormField Context 的 `invalid` 合并                         | `boolean`                              | —              |
| `class`                     | 根节点额外 class                                                           | `any`                                  | —              |
| `ui`                        | 覆盖 slots 样式（`root` / `item` / `swatch`）                              | `Partial<ColorSwatchPickerStyleSlots>` | —              |

色值由 `useTheme` 的 `getThemeColorValue` 解析。解析不到时，按 `type` 回退。

## Events

| 事件                | 说明                             | 参数            |
| ------------------- | -------------------------------- | --------------- |
| `update:modelValue` | 选中值变更时触发（含 `v-model`） | `value: string` |
| `change`            | 选中值变更时同步触发             | `value: string` |

已选中或整组禁用时，不会再发出 `update:modelValue` 和 `change`。

## Slots

| 插槽      | 说明                                                                         |
| --------- | ---------------------------------------------------------------------------- |
| `default` | 替换每一项内部的色块。没有作用域参数。提供该插槽时，各项会套用自定义描边样式 |

插槽内容里可以用 CSS 变量 `--swatch-color` 跟上当前项的颜色。

## Accessibility

根节点是 Reka UI `RovingFocusGroup`，`role="radiogroup"`，`data-slot="color-swatch-picker"`。每一项是 `RovingFocusItem`，`role="radio"`，带 `aria-checked`、`aria-label`（来自该项颜色字符串）和 `data-state`（`checked` / `unchecked`）。组内使用 roving focus。`useFormFieldControl` 合并 `id`、`name`、`disabled` 和字段 `data-*`，并向 FormField 注册控件。另有一个可视隐藏的 `input`，承接这些表单属性。点击、`Enter` 或 `Space` 会选中该项。方向键只移动焦点。

### Keyboard Interactions

| Key                        | Description                              |
| -------------------------- | ---------------------------------------- |
| `Tab`                      | 进入 / 离开组（组内仅一项在 Tab 序中）   |
| `ArrowLeft` / `ArrowRight` | 水平方向移动焦点；`dir="rtl"` 时左右对调 |
| `ArrowUp` / `ArrowDown`    | 垂直方向移动焦点                         |
| `Home` / `PageUp`          | 将焦点移到第一项                         |
| `End` / `PageDown`         | 将焦点移到最后一项                       |
| `Enter` / `Space`          | 选中当前焦点项                           |
