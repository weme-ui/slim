# useTheme

读本地存的主题偏好。存在 `weme-theme-preferences`。颜色名单来自 `virtual:weme-ui-config`。

## Installation

```bash
pnpm dlx @weme-ui/weme-ui add weme-ui/slim/use-theme
```

## Usage

```ts
import { useTheme } from '~/composables/use-theme'

const { preferences, getThemeColors, getThemeColorValue } = useTheme()
preferences.value.appearance = 'dark'
getThemeColorValue('ruby')
```

## Returns

| 字段                 | 类型                                         | 说明                                                                                              |
| -------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `preferences`        | `RemovableRef<ThemePreferences>`             | VueUse `useLocalStorage`；默认全是 `'default'`，`appearance` 默认 `'auto'`                        |
| `getThemeColors`     | `(type?: 'accent' \| 'neutral') => string[]` | 返回 `['default', ...]` 加上配置里的 accent / neutral 色名。`type` 默认 `'accent'`                |
| `getThemeColorValue` | `(color: string) => string \| undefined`     | `'default'` 返回 `undefined`。原始色（`#` / `rgb(` / `var(` 等）原样返回，否则 `var(--{color}-9)` |

## Types

### `ThemeValue`

`'default' | string`

### `ThemeAppearanceValue`

`'auto' | 'light' | 'dark'`

### `ThemeRadiusValue`

`'default' | ThemeRadius`

`ThemeRadius` 来自 `@weme-ui/utilities`：`'none' | 'xs' | 'sm' | 'md' | 'lg' | 'full'`。

### `ThemeScalingValue`

`'default' | ThemeScaling`

`ThemeScaling` 来自 `@weme-ui/utilities`：`'90%' | '95%' | '100%' | '105%' | '110%'`。

### `ThemeAccentValue`

`'default' | (string & {})`

### `ThemeNeutralValue`

`'default' | (string & {})`

### `ThemePreferences`

| 字段         | 类型                   | 说明   |
| ------------ | ---------------------- | ------ |
| `theme`      | `ThemeValue`           | 主题   |
| `appearance` | `ThemeAppearanceValue` | 外观   |
| `radius`     | `ThemeRadiusValue`     | 圆角   |
| `scaling`    | `ThemeScalingValue`    | 缩放   |
| `accent`     | `ThemeAccentValue`     | 强调色 |
| `neutral`    | `ThemeNeutralValue`    | 中性色 |
