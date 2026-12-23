# Icon Picker

选图标。点触发按钮打开面板，可以搜索。值是 `{ icon, color }`。可以单独用，也可以放进 `FormField`。传入 `colors` 时还能选颜色。基于内部 `Popover` 和 Reka UI `RovingFocusGroup`。当前面板会挂上，但动画 `opacity` 可能停在 `0`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add icon-picker
```

## Usage

## Props

| 属性           | 说明                                                                                          | 类型                                                                                        | 默认值                           |
| -------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------- |
| `modelValue`   | 受控选中值；可用 `v-model`。形状是 `{ icon, color }`                                          | `IconPickerValue`                                                                           | —                                |
| `defaultValue` | 非受控初始选中值                                                                              | `IconPickerValue`                                                                           | —                                |
| `icons`        | 可选图标名列表。未传时面板是空态                                                              | `string[]`                                                                                  | —                                |
| `colors`       | 可选颜色列表。有值时过滤栏会出现颜色设置                                                      | `string[]`                                                                                  | —                                |
| `triggerIcon`  | 未选中时触发按钮上的图标（Iconify）                                                           | `IconifyIconProps['icon']`                                                                  | `'mingcute:emoji-line'`          |
| `filterIcon`   | 搜索框和空态用的图标（Iconify）                                                               | `IconifyIconProps['icon']`                                                                  | `'mingcute:search-line'`         |
| `placeholder`  | 搜索框占位文案                                                                                | `string`                                                                                    | `'搜索图标'`                     |
| `emptyText`    | 没有匹配图标时，传给 `Empty` 的 `description`                                                 | `string`                                                                                    | `'请调整搜索条件以找到所需图标'` |
| `id`           | 控件 `id`；未传时回退到 FormField Context                                                     | `string`                                                                                    | —                                |
| `name`         | 控件 `name`；未传时回退到 FormField Context                                                   | `string`                                                                                    | —                                |
| `required`     | 是否必填；会与 FormField Context 的 `required` 合并                                           | `boolean`                                                                                   | —                                |
| `disabled`     | 是否禁用；会与 FormField Context 的 `disabled` 合并。写到隐藏 `input`。触发按钮目前没有绑这项 | `boolean`                                                                                   | —                                |
| `invalid`      | 是否无效；会与 FormField Context 的 `invalid` 合并                                            | `boolean`                                                                                   | —                                |
| `content`      | 透传至内部 `Popover` 的内容定位                                                               | `Omit<PopoverContentProps, 'as' \| 'asChild'> & Partial<EmitsToProps<PopoverContentEmits>>` | —                                |
| `portal`       | 透传至内部 `Popover` 的 Portal                                                                | `Partial<PopoverPortalProps>`                                                               | —                                |
| `dismissible`  | 是否允许点外部或按 `Escape` 关闭面板；未传时走内部 `Popover` 默认 `true`                      | `boolean`                                                                                   | —                                |
| `reference`    | 定位参考元素；透传至内部 `Popover`                                                            | `HoverCardTriggerProps['reference']`                                                        | —                                |
| `class`        | 声明的额外 class；当前模板未使用                                                              | `any`                                                                                       | —                                |
| `ui`           | 覆盖 slots 样式                                                                               | `Partial<IconPickerStyleSlots>`                                                             | —                                |

`ui` 可覆盖：`trigger` / `popover` / `filter` / `filterIcon` / `filterInput` / `filterTotal` / `colorSettings` / `colorSettingsTrigger` / `colorSettingsSwatch` / `colorSettingsMode` / `colorSettingsModeLabel` / `viewport` / `list` / `item` / `empty` / `emptyIcon`。`filterTotal` 在类型里，模板没有用上。

搜索走 Reka UI `useFilter` 的 `contains`，输入会 debounce `200` 毫秒。列表一次渲染 `70` 项，滚到底再加载。触发按钮读的是内部选中图标；外部改 `modelValue` 时，按钮上的图标目前不会跟着变。

颜色由 `useTheme` 的 `getThemeColorValue` 解析。解析不到时回退 `var(--text)`。有 `colors` 时，设置里可以开关「使用默认颜色」。关掉后，选图标会再弹出一块色板。

## Events

| 事件                | 说明                                                                                      | 参数                     |
| ------------------- | ----------------------------------------------------------------------------------------- | ------------------------ |
| `update:modelValue` | 选中值变更（含 `v-model`）                                                                | `value: IconPickerValue` |
| `change`            | 选中图标时同步触发。这时 `v-model` 往往还没写回：未绑定载荷是 `undefined`，已绑定则是旧值 | `value: IconPickerValue` |
| `update:open`       | 写在 emits 类型里。内部 `Popover` 用 `v-model:open` 绑本地状态，当前不会向外触发          | `value: boolean`         |
| `close:prevent`     | `dismissible` 为 `false` 时，点外部或按 `Escape` 被拦住后触发                             | —                        |

## Slots

| 插槽      | 说明                                                                               |
| --------- | ---------------------------------------------------------------------------------- |
| `default` | 替换触发按钮里的内容。没有作用域参数。未提供时显示已选图标，否则显示 `triggerIcon` |

## Accessibility

内部 `Popover` 会渲染 Trigger：`button`，带 `aria-haspopup="dialog"`、`aria-expanded`、`aria-controls`。这个 Trigger 目前没有可见文案。真正看得到的触发按钮在 `Popover` 锚点上，也是原生 `button`，同样没有内置 `aria-label`。内容 `role="dialog"`，`data-slot` 默认是 `icon-picker`。`aria-labelledby` 指向那个空 Trigger。图标列表是 Reka UI `RovingFocusGroup`，`role="radiogroup"`。每一项是 `RovingFocusItem`，`role="radio"`，`aria-label` 来自图标名。选中项带 `data-active`。组内使用 roving focus。聚焦或点一项会选中它。`useFormFieldControl` 合并 `id`、`name`、`disabled` 和字段 `data-*`，并向 FormField 注册控件。可视隐藏的 `input` 落在 `Popover` 默认插槽里，所以会进到 Trigger 按钮内部。

有 `colors` 时，颜色设置按钮外包了 `Tooltip`，外层要有 `TooltipProvider`。

### Keyboard Interactions

| Key                                                  | Description                                           |
| ---------------------------------------------------- | ----------------------------------------------------- |
| `Enter` / `Space`                                    | 在 Trigger 或锚点按钮上打开面板；在图标项上则选中该项 |
| `Escape`                                             | 关闭面板（`dismissible` 为真时）                      |
| `Tab`                                                | 进入 / 离开图标组（组内仅一项在 Tab 序中）            |
| `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` | 在图标间移动焦点；聚焦该项时会选中                    |
| `Home` / `PageUp`                                    | 将焦点移到第一项                                      |
| `End` / `PageDown`                                   | 将焦点移到最后一项                                    |
