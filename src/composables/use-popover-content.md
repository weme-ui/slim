---
dependencies:
  - motion-v
---

# usePopoverContent

根据 open / side / sideOffset 等选项，生成供 motion-v 使用的 `initial` / `animate` / `transition`。

顺便一提，`height`、`side`、`sideOffset` 只在调用时 `toValue` 一次。之后改这些 ref 不会更新。打开关只用 `open.value`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/slim/use-popover-content
```

## Usage

```ts
import { ref } from 'vue'
import { usePopoverContent } from '~/composables/use-popover-content'

const open = ref(false)
const motion = usePopoverContent({
  open,
  height: 200,
  side: 'bottom',
  sideOffset: 6,
})

// motion.value.initial / animate / transition
```

## Parameters

| 参数      | 说明                 | 类型                       | 默认值 |
| --------- | -------------------- | -------------------------- | ------ |
| `options` | 运动选项。字段均可选 | `UsePopoverContentOptions` | `{}`   |

## Returns

`ComputedRef<UsePopoverContentReturn>`。字段见 Types。

## Types

### `PopoverContentSide`

`'top' | 'bottom' | 'left' | 'right'`

### `UsePopoverContentOptions`

| 字段         | 类型                                   | 说明                                     |
| ------------ | -------------------------------------- | ---------------------------------------- |
| `open`       | `Ref<boolean>`                         | 是否打开。未传时内部 `ref(false)`        |
| `height`     | `MaybeRefOrGetter<number \| 'auto'>`   | 展开高度。调用时 `toValue`，假值当成 `0` |
| `side`       | `MaybeRefOrGetter<PopoverContentSide>` | 弹出方向。未传或假值时 `'bottom'`        |
| `sideOffset` | `MaybeRefOrGetter<number>`             | 沿 side 的位移。未传或假值时 `6`         |

### `UsePopoverContentReturn`

| 字段         | 类型                    | 说明                                                                                       |
| ------------ | ----------------------- | ------------------------------------------------------------------------------------------ |
| `initial`    | `Options['initial']`    | `height: 0`、`opacity: 0`。`y`：`left` / `right` 为 `-sideOffset`，`top` / `bottom` 为 `0` |
| `animate`    | `Options['animate']`    | `height` 为调用时读到的高度。打开时 `opacity: 1`，`y` 见下；关闭时 `opacity: 0`、`y: 0`    |
| `transition` | `Options['transition']` | spring：`duration: 0.5`、`bounce: 0.2`                                                     |

打开时 `y`：`bottom` 为 `sideOffset`，`top` 为 `-sideOffset`，`left` / `right` 为 `0`。`Options` 来自 `motion-v`。
