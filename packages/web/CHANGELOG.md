# @a-little-world/little-world-design-system

## 3.6.2

### Patch Changes

- Tabs: the active pill tab uses black text on the default orange background, so it meets WCAG AA. Tabs with an `activeColor` keep their text color.
- FileUploader: the button for picking files has a solid background, so its text is readable in dark mode.
- StarRating: empty stars are outlined instead of filled grey.
- MultiSelection: unselected options without a background no longer look disabled.
- Switch: lighter tracks, with an outline when off. A disabled Switch that is on keeps a muted green track, so it can be told apart from one that is off.
- Combobox: chips of a locked value use normal text colors instead of looking disabled.
- Updated dependencies
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.23.0

## 3.6.1

### Patch Changes

- CheckboxButton: clicking the label toggles the checkbox again (it toggled twice before, so nothing changed).

## 3.6.0

### Minor Changes

- Accordion: items accept `disabled`.
- Add disabled styles to TextInput, TextArea, Checkbox, CheckboxButton, RadioGroup, Switch and Slider, and grey out the Select chevron when disabled. Placeholders in disabled inputs are dimmed too.
- InfoPopover: shows the question mark button as its trigger when no `trigger` is passed.
- Link: add `disabled`. A disabled link doesn't navigate, is skipped when tabbing and is greyed out, or styled like a disabled button for button-style links.
- Stepper: add `disabled`, which stops clickable steps from being clicked and dims them.

### Patch Changes

- Switch, RadioGroup and Slider: `label` now gives the control its accessible name. Switch falls back to a generated `id` when none is passed.
- CheckboxGrid: dark mode uses dark cells instead of light ones.
- Combobox: chips, the overflow count, the clear and open buttons and the field are greyed out when disabled.
- Combobox: the highlighted option uses black text so it meets WCAG AA in dark mode.
- Dark mode: readable text in CheckboxButton labels, Accordion headings, Modal and Dialog content, Banner and tooltip-style Popovers. Banner text is also readable on its default light background now. Tooltip-style Popovers use a darker blue so their text meets WCAG AA in both themes.
- Button: disabled icon buttons no longer show a grey box.
- NavigationMenu: the callout uses a dark blue gradient with light text in both themes, and the indicator arrow follows the theme instead of always being white.
- TextInput: the show-password button is disabled together with the input.
- TextInput: the password toggle is named "show password" while the password is hidden and "hide password" while it is shown. The names were swapped.
- Signature: the canvas follows the theme, and the disabled state uses the shared disabled colours. The exported image stays dark ink on white unless `strokeColor` or `backgroundColor` is set.
- Slider: `disabled` now disables the slider.
- StarRating: empty stars are visible in both themes.
- StatusMessage: Info uses `surface.info` as its background, so it follows the dark theme. No change in light mode.
- Switch and Slider: thumbs are white in both themes, so they stay visible in dark mode. Switch tracks are dark grey when off and dark green when on, so they meet WCAG contrast in both themes. A disabled Switch has an outlined track, a grey thumb and dimmed labels.
- Switch: tapping it in a mobile webview no longer flashes a green box.
- Label and InfoPopover: the question mark button uses the tooltip's blue in light mode and a lighter blue in dark mode, so it meets WCAG contrast in both themes.
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.22.0

## 3.5.0

### Minor Changes

- FileUploader: add `chooseFileLabel`, `addFilesLabel` and `removeFileLabel` so apps can translate the button texts and the remove buttons' names.
- FileUploader: `onError` gets a second argument with an error `code` (`invalid-type`, `too-large`, `too-many`) and the affected `file`, so apps can show their own message. Export the `FileUploaderError` type.
- FileUploader: with `multiple`, show the file limit ("Up to 3 files") in the empty state and how many files are chosen ("2 of 3 files") next to the add button. At the limit the count explains why the add button is gone. Translate both with `maxFilesLabel` and `fileCountLabel`.

### Patch Changes

- FileUploader: a file that is already selected is ignored instead of being added again.
- FileUploader: hide "Add more files" once `maxFiles` is reached.
- FileUploader: with `multiple={false}`, a new file replaces the current one, and only the first of several dropped files is kept.
- FileUploader: Enter and Space open the file picker. The drop zone is only a button while it is empty, so it no longer wraps the remove and add buttons.
- FileUploader: `disabled` also disables the remove buttons and hides the add button.
- FileUploader: no longer renders an image with an empty `src` before the preview is ready.
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.21.0

## 3.4.0

### Minor Changes

- Icons and illustrations: `label` is now optional. Omit it for a decorative graphic, including one next to visible text.
  - A non-empty `label` gives the `<svg>` `role="img"` and `aria-label`. This replaces the hidden label span, so a labelled icon next to visible text is still announced twice. Remove `label` at those call sites.
  - With `labelVisible`, the label is a visible caption and the `<svg>` is `aria-hidden`.
  - An omitted or blank `label` makes the `<svg>` `aria-hidden`.
  - Other SVG props, such as `aria-label`, `aria-labelledby`, `aria-hidden` and `role`, now reach the `<svg>` and take priority over `label`.
  - Gradient ids are now unique per icon, so icons that share a label no longer share a gradient.
  - Removed `aria-labelledby={label}` and `id={label}`, which produced broken and duplicate ids.
- Modal: add `label` (the dialog's accessible name, falls back to "dialog backdrop") and `closeLabel` (the close button's name, falls back to "dialog close button").
- Modal: the dialog now takes focus when it opens (`tabIndex={-1}`), so screen readers announce it. Before, focus fell back to `body`.
- Dialog: `title` now names the dialog. Add `label` to override it and `closeLabel` to name the close button.
- Text: `TextProps` now accepts HTML attributes (`role`, `aria-*`, `data-*` and others), and they reach the element. `color` stays a colour token.

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.20.0

## 3.3.2

### Patch Changes

- Fix StarRating ignoring clicks on the star shape. Icons and illustrations no longer remount their SVG elements on every re-render.

## 3.3.1

### Patch Changes

- Add `allowOverflow` to ProgressBar (default `false`). When true, labels can show a value above max (e.g. 400/300). The fill still caps at 100%.
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.19.1

## 3.3.0

### Minor Changes

- Add `required` support to TextInput, TextArea, DatePicker, TimePicker, RadioGroup, CheckboxGroup, MultiSelection, Slider and Switch
  - Shows a `*` indicator on the field label (also on Select and Combobox, which already accepted `required`)
  - Forwards native `required` to inputs and Radix controls, and `aria-required` where the role supports it
- Add `required` and `id` props to Label
- Add `id` prop to InputError so fields can reference the error text with `aria-describedby`
- Add `cannotError` prop to Slider
- Form fields with an `error` now set `aria-invalid` and link the error text with `aria-describedby`
  - RadioGroup and Slider use the consumer `id`, or a generated one when none is given
- CheckboxGroup and MultiSelection are announced as groups labelled by their heading/label
- DatePicker and TimePicker triggers use `role="combobox"` so required and invalid states are announced; without a `label` they use the placeholder as their name

### Patch Changes

- Add `showValue` to the scale ProgressBar header so the current value is opt-in. The header now shows when `title`, `showValue`, and/or `scoreRest` is set.
- Fix TextInput not showing the error border when `error` is set
- Fix Slider ignoring its `error` prop
- Speed up the InputError transition from 1s to 0.2s
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.19.0

## 3.2.1

### Patch Changes

- Add `showValueInBar` to the scale ProgressBar: shows the value and max (e.g. "270 / 300 Min") inside the track
  - Sits just past the fill in dark green, or inside the fill in white from 60%
  - Fades in once the fill stops moving; ticks under it are hidden
- Fill animates in on mount; scale header score is smaller on the `small` size
- ProgressBar respects `prefers-reduced-motion`

## 3.2.0

### Minor Changes

- Add `scale` variation to ProgressBar: framed bar with step markers, a responsive number row and an optional header
  - New props: `step`, `showScale`, `label`, `title`, `scoreRest`, `endLabel`, `ariaValueText`
  - Number row labels thin out evenly on narrow containers
  - Fill uses a full-track green gradient that keeps each value's colour as the bar grows
- Add `variation` (`basic` | `scale`) and `size` (`small` | `large`) props to ProgressBar
  - `basic`: `small` 8px (default) / `large` 16px
  - `scale`: `small` 32px / `large` 48px (default)
- Export `ProgressBarVariations`, `ProgressBarSizes` and the `ProgressBarProps` type

### Patch Changes

- ProgressBar `value` is now optional (defaults to 0)
- Clamp ProgressBar value to 0…max for the bar and its label; guard against `max` of 0 or below
- Fix duplicate ProgressBar ids: each bar now gets a unique label id
- ProgressBar always has an accessible name, including when the label is hidden in `fullWidth` mode; `label` overrides it
- Share the sticker shadow between Tag and the scale ProgressBar
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.18.0

## 3.1.2

### Patch Changes

- Fix: provide target for modal locking to fix scrolling on native
- Fix scale issue with StarRating
- Update styles for ProgressRing

## 3.1.1

### Patch Changes

- Add FlameIcon, FlameOutlineIcon, LockIcon & LockOpenIcon
- Add width and closeOnClick props to Toast
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.17.1

## 3.1.0

### Minor Changes

- Add new ProgressRing component

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.17.0

## 3.0.1

### Patch Changes

- Add Cta Color props to Banner
- Add color and backgroundColor props to Link
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.16.1

## 3.0.0

### Major Changes

- Create DatePicker component with calendar UI and min/max date validation constraints
- Create TimePicker time selection component with 12/24-hour format and minuteStep support
- Create MultiSelect component for dual-field interdependent selection
- Create FieldHint component for always-visible helper text on fields
- Create FieldGrid component for responsive horizontal field layout
- Create FileUploader component with drag-and-drop file upload support
- Create Table/DataGrid component for tabular data display
- Create PDFViewer component for embedded PDF preview
- Create ChartLibrary with BarChart, LineChart, and PieChart components for reporting views
- Create Signature component for canvas-based signature capture

### Minor Changes

- Add contentAlign prop to Modal & Dialog
- Ensure Banner links have target "\_blank" set
- Add force-color mode styles for our buttons and links

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.16.0

## 2.19.0

### Minor Changes

- RadioGroup: add orientation prop for vertical/horizontal layout support
- Accordion: integrate for long-form section grouping
- Rename Dropdown to Select for standardized naming
- Rename MultiCheckbox to CheckboxGroup
- Add Alert and FormMessage as semantic aliases for StatusMessage

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.15.0

## 2.18.2

### Patch Changes

- Fix Dropdown in modal

## 2.18.1

### Patch Changes

- Add inModal to Multicombobox
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.14.1

## 2.18.0

### Minor Changes

- Add inModal prop to Dropdown and Combobox

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.14.0

## 2.17.1

### Patch Changes

- Fix workspace issue in published package

## 2.17.0

### Minor Changes

- Fix core types leaking

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.13.0

## 2.16.0

### Minor Changes

- Remove Work Sans font & Add DM Sans font
- Use Signika Negative exclusively for headings
- Add variant prop to Multidropdown

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.12.0

## 2.15.1

### Patch Changes

- Fix Button Cirlce instances
- Add prop closeOnBackdropClick to Modal

## 2.15.0

### Minor Changes

- Add Commbobox
- Fix theme switch in Storybook
- Update Button Circle variation styling
- Add cannotError to TextInput & Switch
- Add disabled styles to Dropdown

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.11.0

## 2.14.0

### Minor Changes

- Add Banner component
- Add inline prop to RadioGroup

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.10.2

## 2.13.3

### Patch Changes

- Fix issue with Popover in modal

## 2.13.2

### Patch Changes

- New ProgressBar props: hideLabel & customLabel
- New CardContent props: className & scrollable
- Styling tweaks to Option Button and Stepper
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.10.1

## 2.13.1

### Patch Changes

- Add missing Stepper exports and LoadingType

## 2.13.0

### Minor Changes

- Add Tabs component
- Add Stepper component
- Allow ProgressBar to be full width (fullWidth)
- Extend CardHeader props to include asContainer, align
- Add Stacked Button Variation
- Update styles of Option Button variation

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.10.0

## 2.12.3

### Patch Changes

- Add z-index tokens
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.9.2

## 2.12.2

### Patch Changes

- Improve accessibility of input labels
- Fix type issue with AccordionContent
- Fix Checkbox issues
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.9.1

## 2.12.1

### Patch Changes

- Improve Checkbox animation

## 2.12.0

### Minor Changes

- Improve CheckboxGrid component: Allow for multi-selection, improve design, add scroll buttons

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.9.0

## 2.11.0

### Minor Changes

- Toast api updates
  - Header bar will now be hidden when no headline is supplied
  - The close icon can now be hidden

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.8.0

## 2.10.0

### Minor Changes

- Add new Radio Group type
- Fix styling for Popover close button
- Add withBackground prop to MultiSelection for styling variation

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.7.0

## 2.9.0

### Minor Changes

- Add loading logo type
- Improve Button Icon type styling
- Add ShareScreen Icon
- Improve Icon styling in MultiDropdown & TextInput components

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.6.0

## 2.8.0

### Minor Changes

- Update styling of TextArea and Button Icon Type

## 2.7.0

### Minor Changes

- Expo 54 upgrades

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.5.0

## 2.5.4

### Patch Changes

- Updated dependencies
  - Change versioning for react packages to allow minor update versions for React 19

## 2.6.0

### Patch Changes

- Fix TextArea component mobile keyboard behavior
  - Added touch device detection to prevent Enter key from submitting form on mobile devices
  - Enter key now correctly creates new lines on mobile while maintaining submit functionality on desktop
  - Improved cross-platform compatibility for text input handling
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.4.4

## 2.5.3

### Patch Changes

- Add onlyCountries prop to TextInput (for phone numbers)
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.4.3

## 2.5.2

### Minor Changes

- Add nonInteractive option to text parser
  - Renders interactive elements (buttons, links) as plain text
  - Preserves styling tags (bold, highlight)
  - Prevents URL auto-conversion to clickable links
- Enhance Text component stories with comprehensive nonInteractive visual tests

### Patch Changes

- Fix parser tests for nonInteractive functionality
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.4.2

## 2.5.1

### Patch Changes

- Add className to StatusMessage
- Do not spread key in attribute props for svg elements
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.4.1

## 2.5.0

### Minor Changes

- Upgrade to React 19
- Improve StatusMessage component

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.4.0

## 2.4.0

### Minor Changes

- Implement version 2 of text parser (non-regex based)

## 2.3.4

### Patch Changes

- Fix issue with TextArea size
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.3.4

## 2.3.3

### Patch Changes

- Fix issue with publishing error
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.3.3

## 2.3.2

### Patch Changes

- Fix some dark mode colors
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.3.2

## 2.3.1

### Patch Changes

- **Fix issue with gradient label**
- **Add line-height logic to Text**
- **Add setMode to customThemeProvider**
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.3.1

## 2.3.0

### Minor Changes

- **ESLint Integration**: Added comprehensive ESLint configuration with TypeScript support, React hooks rules, and accessibility guidelines
- **Code Quality**: Implemented strict linting rules for better code consistency and maintainability across all components
- **Type Safety**: Enhanced TypeScript configurations with proper project references and type checking
- **Component Improvements**: Enhanced various component implementations with better styling and functionality

### Patch Changes

- **Utility Consolidation**: Removed duplicate utility files (`isValidUrl.ts`, `validDomains.ts`) and consolidated them in the core package
- **Theme System**: Fixed theme provider issues and improved browser API handling with proper SSR support
- **Component Styling**: Enhanced component styling consistency and improved theme integration
- **Build System**: Updated build configurations for better cross-platform compatibility
- **Dependencies**: Updated and optimized package dependencies for improved performance and security
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.3.0

## 2.2.9

### Patch Changes

- Ensure web Icons take className prop and add surface.quaternary
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.2.3

## 2.2.8

### Patch Changes

- Move theme declaration into index file
- Improve styling of AccordionContent
- Remove redundant copy-declaration scripts

## 2.2.7

### Patch Changes

- Fix theme type declaration import in index file (Unsuccessful)

## 2.2.6

### Patch Changes

- Fix theme type declaration import in index file (Unsuccessful)

## 2.2.5

### Patch Changes

- Fix theme type declaration import in theme file (Unsuccessful)

## 2.2.4

### Patch Changes

- **TypeScript Integration**: Fixed styled-components theme type declarations by ensuring theme.d.ts is included in build output, resolving "Property 'color' does not exist on type 'DefaultTheme'" errors in consuming applications
- **Accordion Component**: Added ContentWrapper prop for flexible content styling - consumers can now pass custom styled components to wrap accordion content
- **Icon System**: Enhanced icon gradient system with improved diagonal gradient support for better visual consistency
- **SVG Processing**: Improved SVG gradient definitions with better universal applicability across different icon shapes
- **Accordion Component**: Fixed TypeScript issues with Accordion component by removing required type prop dependency
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.2.2

## 2.2.3

### Patch Changes

- **Theme System**: Fixed critical theme provider issues that were causing undefined theme objects and runtime errors in consuming applications
- **Dependencies**: Moved react-router and styled-components to peer dependencies to prevent version conflicts and bundling issues
- **Accordion Component**: Fixed TypeScript issues with Accordion component by removing required type prop dependency
- **Icon System**: Improved gradient system with better universal gradient support for square icons
- **Build Process**: Enhanced build configuration and dependency management
- **Component Exports**: Added ThemeWeb type export for better TypeScript support
- **Testing**: Improved test configuration and setup for better reliability

### Updated Dependencies

- @a-little-world/little-world-design-system-core@1.2.1

## 2.2.2

### Patch Changes

- **Type Exports**: Added ThemeWeb type export for better TypeScript integration
- **Component Improvements**: Enhanced various component implementations and exports

## 2.2.1

### Patch Changes

- **Theme Provider**: Fixed theme provider issues in web package that were causing undefined theme objects
- **Testing**: Resolved test configuration issues and improved test setup
- **Component Stability**: Enhanced component stability and error handling

## 2.2.0

### Minor Changes

- **Font Loading**: Fixed issues with loading fonts in web environments by implementing conditional font exports
- **Theme Integration**: Improved theme construction to properly preserve breakpoints, radius, and spacing properties

### Patch Changes

- **Build System**: Enhanced build process for better cross-platform compatibility
- **Package Structure**: Improved package organization and exports

### Updated Dependencies

- @a-little-world/little-world-design-system-core@1.2.0

## 2.1.0

### Minor Changes

- **Illustration Components**: Enhanced illustration component system with improved SVG processing and better component structure
- **Icon Components**: Updated icon component creation utilities for better performance and consistency
- **Theme Integration**: Improved theme handling and integration across components
- **SVG Utilities**: Enhanced SVG processing utilities for better web rendering
- **Component Exports**: Updated component exports to include latest illustration and icon improvements

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.1.5

## 2.0.3

### Patch Changes

- Fix patch build issue with incorrect reference to workspaces
- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.1.4

## 2.0.2

### Patch Changes

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.1.3

## 2.0.1

### Patch Changes

## 📚 Documentation Improvements

- **Storybook MDX**: Enhanced theme accessibility in MDX documentation files
- **Design Tokens**: Added comprehensive documentation for spacing, radius, and breakpoints
- **Color System**: Improved color token documentation with proper theme implementation
- **Typography**: Updated typography documentation with accurate font size values from core

## 🔧 Technical Improvements

- **Theme Integration**: Fixed MDX files to use theme directly instead of tokensPixelated
- **Documentation Structure**: Reorganized foundation documentation for better discoverability
- **Implementation Examples**: Updated all code examples to use proper styled-components theme pattern

- Updated dependencies
  - @a-little-world/little-world-design-system-core@1.1.2

## 2.0.0

### Major Changes

- bd7e9d2: # BREAKING: Monorepo Refactor - Core Package Extraction

  ## What Changed
  - **Extracted shared design tokens and types** into a new `@a-little-world/little-world-design-system-core` package
  - **Restructured the design system** into a monorepo with separate packages for web, native, and core
  - **Updated styled-components** from v5 to v6 for better compatibility
  - **Added Toast component** to the core package

  ## Why This Change Was Made
  - **Better separation of concerns** - Core tokens and types are now reusable across web and native
  - **Improved maintainability** - Shared code is centralized and versioned independently
  - **Enhanced developer experience** - Clear package boundaries and dependencies
  - **New functionality** - Toast component provides consistent notification system

  ## How to Update Your Code

  ### For Web Applications
  1. **Update your package.json**:

     ```json
     {
       "dependencies": {
         "@a-little-world/little-world-design-system": "^2.0.0",
         "@a-little-world/little-world-design-system-core": "^1.1.0"
       }
     }
     ```

  2. **Update imports** (if you were importing tokens directly):

     ```typescript
     // OLD
     import {
       colors,
       spacing,
     } from '@a-little-world/little-world-design-system';

     // NEW
     import {
       colors,
       spacing,
     } from '@a-little-world/little-world-design-system-core';
     ```

  3. **Component imports remain the same**:
     ```typescript
     import { Button, Text } from '@a-little-world/little-world-design-system';
     ```

  ### For React Native Applications
  1. **Add the native package**:

     ```json
     {
       "dependencies": {
         "@a-little-world/little-world-design-system-native": "^0.1.0",
         "@a-little-world/little-world-design-system-core": "^1.1.0"
       }
     }
     ```

  2. **Import components**:
     ```typescript
     import {
       Button,
       Text,
     } from '@a-little-world/little-world-design-system-native';
     ```

  ## Migration Checklist
  - [ ] Update package.json dependencies
  - [ ] Update any direct token imports to use the core package
  - [ ] Test your application thoroughly
  - [ ] Update any build configurations if needed

  ## Support

  If you encounter any issues during migration, please check the [documentation](https://github.com/a-little-world/little-world-design-system) or create an issue.

### Patch Changes

- Updated dependencies [bd7e9d2]
  - @a-little-world/little-world-design-system-core@1.1.0
