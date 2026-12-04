# Breadcrumb

面包屑。按路径把当前页标出来。有 `to` 的项会变成 `Link`。最后一项是当前页。相同 `label` 只留第一次出现的。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add breadcrumb
```

## Usage

## Props

| 属性            | 说明                                                                                          | 类型                            | 默认值  |
| --------------- | --------------------------------------------------------------------------------------------- | ------------------------------- | ------- |
| `as`            | 根节点渲染成的元素或组件（Reka UI `Primitive`）                                               | `AsTag \| Component`            | `'div'` |
| `asChild`       | 合并到子元素上渲染（Reka UI composition）                                                     | `boolean`                       | `false` |
| `items`         | 路径项。每项有 `label`、可选 `icon`、`to`、`disabled`。按 `label` 去重，只保留第一次          | `BreadcrumbItem[]`              | —       |
| `separator`     | 项之间的分隔文字。有 `separatorIcon` 时不渲染                                                 | `string`                        | `'/'`   |
| `separatorIcon` | 项之间的分隔图标（Iconify）。传入时优先于 `separator`                                         | `IconifyIconProps['icon']`      | —       |
| `class`         | 根节点额外 class                                                                              | `any`                           | —       |
| `ui`            | 覆盖 slots 样式（`root` / `list` / `item` / `link` / `icon` / `separator` / `separatorIcon`） | `Partial<BreadcrumbStyleSlots>` | —       |

`icon` 是 Iconify 图标。`to` 有值时该项渲染成 `Link`（`unstyled`），否则是 `span`。`disabled` 给这一项加 `is-disabled`。当前项永远是去重后的最后一项。

## Slots

| 插槽        | 说明                                                                                                                               |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `start`     | 列表前面                                                                                                                           |
| `default`   | 单项内容。作用域参数：`{ item, active }`。`active` 为最后一项。未提供时：有 `to` 渲染 `Link`，否则 `span`；有 `icon` 时前置 `Icon` |
| `separator` | 项之间的分隔。最后一项后面不渲染。未提供时：有 `separatorIcon` 渲染 `Icon`，否则显示 `separator`                                   |
| `end`       | 列表后面                                                                                                                           |

## Accessibility

根节点默认是 `div`（Reka UI `Primitive`），`data-slot="breadcrumb"`。里面是 `ul` / `li`。当前项是最后一项，对应 `li` 带 `data-active`。有 `to` 时内容走 `Link`，没有就 `span`。
