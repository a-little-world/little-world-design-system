# @a-little-world/little-world-design-system-core

## 1.23.0

### Minor Changes

- Add the `orange45` core color.

### Patch Changes

- Light theme: `text.accent` is a darker blue (`blue40`) and `text.highlight` a darker orange (`orange45`), so accent and highlighted text meet WCAG AA.

## 1.22.0

### Minor Changes

- Add `disabled` to `AccordionItemProps`, `LinkBaseProps` and `StepperProps`.
- Add the `red35` core color.
- Add the `surface.tooltip` and `text.onBold` theme colors.

### Patch Changes

- Light theme: `text.error` uses the darker `red35` so error text meets WCAG AA. Dark theme: `text.heading` is lighter (`blue30`) and `text.control` dark, so headings and secondary buttons meet WCAG AA.
- Dark theme: lighter `text.warning`, `text.info`, `border.warning` and `border.info`, and a dark `surface.warning`, so warning and info messages are readable. `surface.subtle` is now dark blue instead of light orange.

## 1.21.0

### Minor Changes

- FileUploader: add `chooseFileLabel`, `addFilesLabel` and `removeFileLabel` to `FileUploaderProps`.
- FileUploader: `onError` gets a second argument, `FileUploaderError`, with an error `code` (`invalid-type`, `too-large`, `too-many`) and the affected `file`.
- FileUploader: add `maxFilesLabel` and `fileCountLabel` to `FileUploaderProps`.

## 1.20.0

### Minor Changes

- Make `label` optional in `IconBaseProps`, `IllustrationProps` and `SvgTransformOptions`. Omit it for a decorative icon or illustration.
- Add `labelVisible` to `SvgTransformOptions`

## 1.19.1

### Patch Changes

- Add `allowOverflow` to `ProgressBarBaseProps` (default `false`). When true, `value` may exceed `max` and is displayed as such (e.g. 400/300). The fill still caps at 100%.

## 1.19.0

### Minor Changes

- Add `required` to `TextInputBaseProps`, `DatePickerBaseProps`, `TimePickerBaseProps` and `RadioGroupBaseProps`
- Add `showValue` to the scale ProgressBar header so the current value is opt-in. The header now shows when `title`, `showValue`, and/or `scoreRest` is set.

## 1.18.0

### Minor Changes

- Add ProgressBar variation and size types: `ProgressBarVariations`, `ProgressBarSizes` and `PROGRESS_BAR_HEIGHTS`
- Add ProgressBar prop types: `ProgressBarVariationProps` and `ProgressBarScaleProps`
- Add scale helpers: `getMarkers`, `getScaleLabelStep`, `getScaleLabelSteps`, `getScaleLabelBands` and `SCALE_LABEL_MAX`
- Add `gradient.green10` theme colour (light and dark)
- Add `radius.ginormous` and `coreSpacing.space1250` tokens

### Patch Changes

- `ProgressBarBaseProps.value` is now optional
- `calculateProgress` clamps to 0–100 and returns 0 when `max` is 0 or below

## 1.17.1

### Patch Changes

- Add FlameIcon, FlameOutlineIcon, LockIcon & LockOpenIcon
- Add width and closeOnClick props to Toast

## 1.17.0

### Minor Changes

- Add new ProgressRing component

## 1.16.1

### Patch Changes

- Add Cta Color props to Banner
- Add color and backgroundColor props to Link

## 1.16.0

### Minor Changes

- Create DatePicker component types with calendar, min/max date bounds, and disabled date props
- Create TimePicker component types with 12/24-hour format, minuteStep, and time value props
- Create MultiSelect component types for dual-field interdependent selection
- Create CheckboxGroup component types for multi-checkbox selection with orientation support
- Create FileUploader component types and props with drag-and-drop support
- Create Table/DataGrid component types with column and sorting definitions
- Create PDFViewer component types and props for embedded PDF preview
- Create ChartLibrary types (BarChart, LineChart, PieChart) with chart-specific props
- Create Signature component types for canvas capture
- Create FieldHint component types for always-visible helper text
- Create FieldGrid component types for responsive field layout

## 1.15.0

### Minor Changes

- Add orientation prop to RadioGroup for vertical/horizontal layout support
- Rename Dropdown to Select for standardized naming
- Rename MultiCheckbox to CheckboxGroup
- Add Alert and FormMessage as semantic aliases for StatusMessage

## 1.14.1

### Patch Changes

- Add inModal to Multicombobox

## 1.14.0

### Minor Changes

- Add inModal prop to Dropdown and Combobox
- add shareScreenStop Icon

## 1.13.0

### Minor Changes

- Fix core types leaking

## 1.12.0

### Minor Changes

- Remove Work Sans font & Add DM Sans font
- Add MultiDropdown types

## 1.11.0

### Minor Changes

- Add Commbobox
- Add cannotError prop to TextInput
- Add Xsmall input width

## 1.10.2

### Patch Changes

- Add Banner types and props
- Add inline prop to RadioGroup

## 1.10.1

### Patch Changes

- New CardContent props: className & scrollable

## 1.10.0

### Minor Changes

- Add Tabs prop types
- Add Stepper prop types and variables
- Add FullWidth to CardSizes
- Extend CardHeader props
- Add Stacked type to ButtonVariations

## 1.9.2

### Patch Changes

- Add z-index tokens

## 1.9.1

### Patch Changes

- Expose Style Types
- Add more color tokens

## 1.9.0

### Minor Changes

- Add sizes to Checkbox props

## 1.8.0

### Minor Changes

- Toast api updates
  - Header bar will now be hidden when no headline is supplied
  - The close icon can now be hidden

## 1.7.0

### Minor Changes

- Add new Radio Group type

## 1.6.0

### Minor Changes

- Add loading sizes and types
- Add shareScreen Icon

## 1.5.0

### Minor Changes

- Expo 54 upgrades

## 1.4.4

### Patch Changes

- Add `dim` color to surface tokens
- Added `surface.dim` color token for both light and dark themes
- `dim` provides a theme-agnostic darker surface color (second darkest in light mode, second lightest in dark mode)
- Updated type definitions to include `dim: string` in the surface interface
- Add new icons

## 1.4.3

### Patch Changes

- Add onlyCountries prop to TextInput
- Add color.surface.elavated to tokens
- Tweak dark mode palette

## 1.4.2

### Patch Changes

- Update color tokens for improved contrast and accessibility
  - Update surface.contrast color from orange10 to white
  - Update surface.accent color from orange50 to gray65
  - Update text.link color from blue20 to blue10
- Add additional spacing tokens (xxxlarge, xxxxlarge)

## 1.4.1

### Patch Changes

- Update dark mode palette
- Remove data-name from logo svg

## 1.4.0

### Minor Changes

- Upgrade to React 19
- Add status related colors to tokens
- Add yellow color range

## 1.3.4

### Patch Changes

- Ensure font-family naming is aligned across web & native
- Add WavyBlock illustration

## 1.3.3

### Patch Changes

- Fix issue with publishing error

## 1.3.2

### Patch Changes

- Fix some dark mode colors

## 1.3.1

### Patch Changes

- **Improve Svg processing script**: Ensure that nodes with both stroke and fill are handled correctly
- **Add setMode to ThemeContentType**
- **Add lineHeight to certain Text types**

## 1.3.0

### Minor Changes

- **ESLint Integration**: Added comprehensive ESLint configuration with TypeScript support, React hooks rules, and accessibility guidelines
- **Code Quality**: Implemented strict linting rules for better code consistency and maintainability
- **Type Safety**: Enhanced TypeScript configurations with proper project references and type checking

### Patch Changes

- **Type Definitions**: Enhanced type definitions for better TypeScript support across all components

## 1.2.3

### Patch Changes

- Ensure web Icons take className prop and add surface.quaternary

## 1.2.2

### Patch Changes

- **Icon System**: Add new Icons and Illustrations

## 1.2.1

### Patch Changes

- **Type Definitions**: Enhanced SVG type definitions for better TypeScript support

## 1.2.0

### Minor Changes

- **Font Loading**: Fixed issues with loading fonts in web environments by implementing conditional font exports
- **Theme Integration**: Improved theme construction to properly preserve breakpoints, radius, and spacing properties
- **Module Resolution**: Resolved circular dependency issues in native package components

### Patch Changes

- **Build System**: Enhanced build process for better cross-platform compatibility
- **Package Structure**: Improved package organization and exports

## 1.1.5

### Patch Changes

- **Illustrations**: Updated and optimized SVG illustrations including brokenChain, laptopWithPhone, livingRoom, questionMarks, and wavyLines
- **Icons**: Enhanced profileChat icon with improved SVG structure
- **Color Tokens**: Refined color system with updated token definitions for better consistency
- **Core Tokens**: Improved core design token structure and organization
- **SVG Processing**: Enhanced SVG generation and processing utilities for better performance

## 1.1.4

### Patch Changes

- Fix patch build issue with incorrect reference to workspaces

## 1.1.3

### Patch Changes

- Add isValidUrl to utils - required for text parser

## 1.1.2

### Patch Changes

- ## 🐛 Bug Fixese
  - **Typography**: Resolved text component styling problems in native package

## 1.1.1

### Changed

- Removed all individual font files, now only variable fonts are included (`SignikaNegative-Variable.ttf`, `WorkSans-Variable.ttf`).
- Updated font exports and usage to use variable fonts for all weights.
- Reduced package size from ~7.7MB to ~4.1MB.
