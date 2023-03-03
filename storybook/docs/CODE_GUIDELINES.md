# Code Guidelines

[Name of design system] follows these principles and conventions for HTML, CSS, and JavaScript/TypeScript/React:

- [HTML](#html)
- [CSS](#css)
  - [CSS design principles](#css-design-principles)
  - [CSS conventions](#css-conventions)
  - [Utility classes](#utility-classes)
  - [Theming conventions](#theming-conventions)
  - [Design tokens](#design-tokens)
- [JavaScript](#js)
  - [JavaScript principles](#js-principles)
  - [JavaScript/React conventions](#js-conventions)
  - [Component rules and considerations](#component-rules)
  - [Component API naming conventions](#api-naming)
  - [Assets](#assets)
  - [Tools](#tools)
  - [Workflow](#workflow)

# HTML principles and conventions <a name="html"></a>

- **Use semantic markup.** That means using the `<button>` tag rather than `<div onClick={toggle}>` when a button is required, an `<a>` tag when a link is required, and so on.
- **Clarity over brevity** Developers should be able to understand what's going on with markup at a glance. Avoid cryptic abbreviations and nicknames, add proper indenting & spacing, and use clear comments.
- **Accessibility.** Markup should be accessible and [follow best practices](https://www.a11yproject.com/checklist/). Use (but [don't abuse](https://www.deque.com/blog/top-5-rules-of-aria/)) <abbr title="Accessible Rich Internet Applications">ARIA</abbr> attributes.
- Native HTML elements (e.g. `<input>`, `<select>`) should be preferred over custom elements whenever possible. Native elements provide a slew of functionality and accessibility best practices out of the box.

---

# CSS

## CSS design principles <a name="css-design-principles"></a>

- **Portable** - The CSS architecture uses CSS classes for styling (versus CSS-in-JS tooling) in order to ensure the CSS is portable across frameworks and web technologies.
- **Clarity over brevity** CSS class naming conventions are verbose, but they deliver clarity, legibility, and reslience in exchange.
- **Modular** - Component styles are fully modular in order to keep things tightly scoped and to avoid unintended style bleeding.
- **Limit chaining and multiple selectors** Chaining and descendant selectors should be avoided wherever possible in order to keep CSS as DOM-independent and modular as possible.

## CSS conventions <a name="css-conventions"></a>

[Name of design system] follows a [BEM](http://getbem.com/introduction/)-like syntax, extending it further to follow more of [BEMIT](http://csswizardry.com/2015/08/bemit-taking-the-bem-naming-convention-a-step-further/)-like conventions.

### BEM syntax

BEM stands for “Block Element Modifier”. Here's a breakdown of what that means:

- **Block** is the primary component block (e.g. `.cn-c-button`)
- **Element** is a child of the primary block (e.g. `.cn-c-button__text`)
- **Modifier** is a variation of a component style (e.g. `.cn-c-button--secondary`)

[Name of design system] extends BEM's conventions to create even more explicit, encapsulated class names.

### Global namespace

[Name of design system] uses a global namespace of `cn-` prefix to all styles that come from the design system. This is done to:

- Avoid naming collisions with code coming from other sources
- Clarify the source of the code, distinguishing Company Design System's markup/styles from code coming from other codebases and libraries.

### Class prefixes

In addition to the global `cn-` namespace, [Name of design system] uses [class prefixes](http://csswizardry.com/2015/03/more-transparent-ui-code-with-namespaces/) to provide additional clarity to the job a given class plays. [Name of design system] uses the following class prefix conventions:

- **`c-`** for UI components, such as `.cn-c-button`
- **`l-`** for layout-specific component styles, such as `.cn-l-container`
- **`u-`** for utilities, such as `.cn-u-margin-bottom-none`
- **`is-` and `has-`** for specific states, such as `.cn-is-active`

### Putting it all together: anatomy of a class

Combining BEM conventions, a global namespace, and category prefixes results in an explicit (and yes, verbose) class string that allows developers to deduce what job it does.

Let's take a look at the following example:

`.cn-c-button--inverted`

- `cn-` is the global namespace for all styles coming from [Name of design system].
- `c-` is the category of class, which in this case `c-` means “component”
- `button` is the block name (“Block” being the “B” in BEM)
- `--inverted` is a modifier, indicating a stylistic variation of the block (“Modifier” being the “M” in BEM)

Here's another example:

`.cn-l-grid__item`

- `cn-` once again is [Name of design system]'s global namespace.
- `l-` is the category of class, which in this case `l-` means “layout”
- `grid` is the block name
- `__item` is an element, indicating that this is a child of the block (“Element” being the “E” in BEM)

### The Dos and Don'ts of BEM

#### Do's

- Always declare the block class for a component (e.g. `cn-c-card`, `cn-c-button`, etc.). Modifier classes on their own (e.g. `cn-c-card--inverted` or `cn-c-button--primary`) are not permitted.
- Each element within a component _must_ include the appropriate class applied in accordance with BEM standards (e.g. `cn-c-accordion__panel` or `cn-c-text-field__label`). Unclassed elements (e.g. stray `<p>` or `<span>` tags) are not permitted (with the exception of the `TextPassage` component which is explicitly designed to handle uncontrolled markup). While verbose, this approach yields a consistent codebase, allows for tight styling control, better future proofs of the design system's codebase.

#### Don'ts

- **Don't** use BEM "grandchildren", meaning using the `__` part of BEM more than once (e.g. `cn-c-breadcrumb__item__icon`). For a link inside `cn-c-primary-nav__item`, write it as `cn-c-primary-nav__link` instead of `cn-c-primary-nav__item__link`.
- **Don't** use a modifier without a block. For example, don't use `cn-c-button--primary` modifier without the `cn-c-button` block class. Use `class="cn-c-button cn-c-button--primary"`, **not** `class="cn-c-button--primary"`.

### CSS Nesting

Keep SCSS files as flat as possible rather than [nesting](https://sass-lang.com/guide#topic-3). Nesting is only used for the following situations:

- Media queries
- States and pseudo-selectors
- Parent selectors

#### Media queries

```scss
.cn-c-primary-nav {
  /**
    * 1) On larger displays, convert to a horizontal list
    */
  @media all and (min-width: 40em) {
    display: flex;
  }
}
```

#### States and pseudo-selectors

```scss
.cn-c-button {
  background: $cn-color-button-background-color;

  &:hover,
  &:focus {
    background: $cn-color-button-background-color-hover;
  }

  &:after {
    content: '';
    display: block;
  }
}
```

#### Parent selectors

Use [parent selectors](https://sass-lang.com/documentation/style-rules/parent-selector) to target a selector when it appears inside a specific parent element. Use parent selectors instead of child selectors in order to co-locate all styles around a specific selector, which improves maintability and findability (read more in [Leading Ampersands for modifiers in Sass: An anti-pattern](https://chipcullen.com/leading-ampersands-in-sass-an-anti-pattern/)).

Use the following conventions:

```scss
.cn-c-button {
  // c-button code
}

.cn-c-button--secondary {
  // c-button--secondary code
}

.cn-c-button--sm {
  // c-button--sm code
}

.cn-c-button__text {
  // c-button__text code

  .cn-c-button--secondary & {
    // c-button__text within c-button--secondary code
  }

  .cn-c-button--sm & {
    // c-button__text within c-button--sm code
  }
}
```

### CSS Comments

[Name of design system] uses the following commenting conventions, which take much inspiration from [these commenting guidelines](https://cssguidelin.es/#commenting).

For example:

```scss
/*------------------------------------*\
    # BUTTON
\*------------------------------------*/

/**
 * Button
 */
.cn-c-button {
}

/**
 * Full width button
 * 1) Button should take up the full width of the container it lives within
 * 2) Pushes the button away from the other content because it lives in a flexbox container
 * 3) I know this a weird magic number, but blah blah blah
 */
.cn-c-button--full-width {
  background: red;
  margin-right: auto; /* 2 */
  width: 100%; /* 1 */
  height: 37px; /* 3 */
}
```

### Other CSS Rules

- [Name of design system] generally arranges CSS properties in the following manner (although more as a guideline than a strictly-enforced convention):

```css
.element {
  [includes, including typography]
  [positioning]
  [box model]
  [color]
  [transition]
}
```

- Media queries should live inside each class name. This makes it easier for a developer to focus on a class name, rather than finding confusion with class names written twice in a file and getting lost.

Instead of:

```scss
.cn-c-primary-nav {
  flex-direction: column;
}

@media (min-width: $cn-bp-md) {
  .cn-c-primary-nav {
    flex-direction: row;
  }
}
```

Use:

```scss
.cn-c-primary-nav {
  flex-direction: column;

  @media (min-width: $cn-bp-md) {
    flex-direction: row;
  }
}
```

## Utility classes <a name="utility-classes"></a>

[Name of design system] provides a number of utility classes (e.g. `cn-u-margin-bottom-lg` and `cn-u-padding-none`) that can be appended to components (e.g. `<TableCell className="cn-u-padding-none">`) in order to achieve certain style results. Utility classes provide an additional layer to help "massage" components into place without having to overwhelm component styles with too many style variants.

- Utility classes can be found in `src/components/Utilities`
- Utility classes use the `!important` declaration to override any existing component styles

## Theming conventions <a name="theming-conventions"></a>

[Name of design system] is a [themeable design system](https://bradfrost.com/blog/post/creating-themeable-design-systems/) that incorporates some high-level UI application variables to make easy systematic changes to the UI.

This is a "lightly" themed system, meaning that only a few variables (such as key UI colors and other properties like border radius) are available for theming.

### Themeable component conventions

Components that ingest theme variables (defined in [design tokens](#design-tokens)) should follow these conventions:

First, define any themeable property at the top of the component's `scss` file mapped to the desired theme design token. Sass's [`!default`](https://sass-lang.com/documentation/variables#default-values) value must be applied to each declaration. For instance:

```scss
/*------------------------------------*\
    #BUTTON
\*------------------------------------*/

/**
 * Define themable properties
 */
$c-button-border-radius: $cn-theme-border-radius !default;
```

Defining each themeable property at the top of each component file helps in several ways:

- Themeable properties are separated from non-themeable design properties
- Themeable properties can be overridden at the component level to achieve desired design results. For example, `$cn-theme-border-radius` is mapped to many components (form controls, buttons, cards, and others) by default, but that value can be overridden (e.g. setting `$cn-card-border-radius: 0` in `src/css/scss/abstracts/_theme-overrides.scss`)

- Follow the following naming conventions for themeable properties in [Name of design system] component files:

```scss
$cn-[component-name]-[optional-element]-[optional-modifier]-[css-property]-[optional-state]
```

[Name of design system] uses [design tokens](https://css-tricks.com/what-are-design-tokens/) to store low-level design variables in an agnostic place. There are a few reasons for this:

- **It anticipates any future platforms or formats the design language needs to support**, whether iOS and/or Android apps, JSON consumption, adopting CSS custom properties, etc.
- **Anticipates future design took integration** - design tools are becoming more sophisticated although we're still not _quite_ there to be able to automatically sync design and code, but by having design tokens in it
- **It unlocks theming capabilities** by isolating core brand attributes away from the core component library, allowing for wholesale design language changes without having to do large refactors of the component code.

### Token Artchitecture Conventions

#### Namespace

[Name of design system]'s design tokens are prefixed with `cn-` to denote that the design tokens are coming from the design system. This helps prevent collisions with non-design system variables.

[Name of design system]'s token architecture is split into two tiers:

- **Tier 1 - Definitions**: `src/design-tokens/theme-1/tier-1-definitions` contains the brand’s core design value definitions, serving as the raw materials for the UI’s visual design
- **Tier 2 - Applications**: `src/design-tokens/theme-1/tier-2-applications` Applies first-tier variables to theme and common UI application variables to be ingested by the components.

### Tier 1 - Definitions

#### Animation

- `cn-anim-fade-` for fading between frames (e.g. button background color changes, alert messages fading out, etc). Typically default to "short" and "long" as values.
- `cn-anim-rotate-` for defining rotation durations (e.g. animating an icon on click)
- `cn-animation-ease-` for animation easing properties (`ease-in`, `ease-out`, cubic bezier values)

#### Borders

- `cn-border-width-` for border widths. Typically default to t-shirt sizes (`small`, `medium`, `large`, `xl`). Note: It's helpful to agree to always use value names consistently (e.g. always use `small` not `sm` or vice versa)
- `cn-border-radius-` for border radius values. Typically default to t-shirt sizes, although sometimes "pill" or "round" might also be present

#### Breakpoints

- `cn-bp-` for breakpoint. Typically default to t-shirt sizes (e.g. `cn-bp-sm`, `bp-lg`, etc). Note: we [deliberately avoid](https://bradfrost.com/blog/post/7-habits-of-highly-effective-media-queries/) using "mobile" and "tablet" and "desktop" as values to promote a more device-agnostic system.

#### Colors

- `cn-color-brand-` for brand-specific color values (e.g. `cn-color-brand-starbucks-green` or `cn-color-brand-coca-cola-red`)
- `cn-color-neutral-` for black, white, and grayscale (or similar) values (e.g. `cn-color-neutral-white`, or `color-neutral-50`). We default to the [percentage gray](https://medium.com/eightshapes-llc/color-in-design-systems-a1c80f65fa3) instead of using values like "gray-light" and "gray-dark". `cn-color-neutral-90` is closer to black and `cn-color-neutral-02` is a very light gray.
- `cn-color-utility-` for info, warning, error, success, and info (e.g. `cn-color-utility-error` and `color-utility-success`). Sometimes these are aliases of brand colors (for instance when `color-brand-red` is used to denote an error). We also include `-light` variants (e.g. `cn-color-utility-error-light` for background colors for error state components like alerts or form fields.

#### Layout

- `cn-l-max-width` for layout container width. This caps the width of the UI so it doesn't go full bleed.
- `cn-l-linelength-width` for containing passages of text to a comfortable character length

#### Shadows

- `cn-box-shadow-` for box shadow definitions. We default to t-shirt sizes (e.g. `cn-box-shadow-lg` ) for shadows.

#### Size

- `cn-size-base-unit` to define our sizing base unit. This is used to size grids, component padding and margin, and other things. We use an 8-point grid nearly always, so our base unit is set to `0.5rem`, which equals `8px`

#### Typography

- `cn-font-family-` for font family definitions. We default to "primary" "secondary" and "tertiary" for font-family definitions.
- `cn-font-size-` for font size definitions. We typically default to t-shirt sizes (e.g. `font-size-sm`, `font-size-md` for body text, `font-size-lg`, and so on).
- `cn-line-height-` for line height definitions. These are unitless relative values and we default to t-shirt sizes (e.g. `line-height-md: 1.5` )
- Note: `text-transform` and `letter-spacing` are applied directly in typography preset definitions rather than defined as design tokens.

### Tier 2 - Applications

Tier 2 token defitions declare UI theme. The common user interface language can be thought of as a "theme", and those variables are prefixed with `theme-`. Theme token details can be found in `src/design-tokens/tier-2-applications/_theme.yml`

---

# JavaScript <a name="js"></a>

## JavaScript/React principles <a name="js-principles"></a>

- **Presentational Components Only** - [Name of design system] provides a library of reusable [presentational UI components](https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0) that are consumed by Company name applications. These presentational components are "dumb" and don't contain any application business logic and aren't hooked up to any data models.
- **Predictable APIs** - [Name of design system] provides consistent, clear [component APIs](#component-naming) in order to provide a smooth user developer experience.
- **Composition over inheritence** [Name of design system] adheres to the [composition over inheritence](https://en.wikipedia.org/wiki/Composition_over_inheritance) principle in order to create clean, extensible components that aren't tied to specific contexts or content.

---

## JavasScript Conventions <a name="js-conventions"></a>

[Name of design system] is built using [React](https://reactjs.org/), but should be built in a way to promote portability with other frameworks, especially with regards to HTML and CSS.

### Component directory structure:

The design system's component directory contains all of the design system's components.

```
- ComponentName
  - ComponentName.tsx
  - ComponentName.scss
  - ComponentName.test.tsx
  - ComponentName.stories.tsx
```

- `ComponentName.tsx` contains the TypeScript-powered JSX structure and functionality for the component.
- `ComponentName.scss`contains the styles for the component. All components must include a `.scss` file with the exception of [compound components](#compound-components)
- `ComponentName.test.js` contains all the tests for the component
- `ComponentName.stories.js` contains all the [stories](https://storybook.js.org/basics/writing-stories/) for the component.

## Anatomy of a component

### Imports

There's a specific ordering/clustering the framework follows for importing modules into a component.

Here's an example:

```js
import React, { ReactNode } from 'react'; // 1
import classnames from 'classnames'; // 2
import { Icon } from '../Icon/Icon'; // 3
// 4
```

1. Import React first
2. Import utility/library dependencies next
3. Import other [Name of design system] components
4. Import any other necessary assets

### Prop definitions

```tsx
export interface Props {
  /**
   * Toggles the ability to dismiss the alert via an close button in the top right of the alert
   */
  dismissible?: boolean;

  ...
}
```

All component props must be defined with appropriate [TypeScript type](https://www.typescriptlang.org/docs/handbook/basic-types.html) applied. Each prop must contain a comment above the prop declaration to document the prop's function. These comments and prop declarations are automatically converted into prop documentation in Storybook.

### Export module

```tsx
export const ComponentName: React.FC<Props> = ({
  list,
  of,
  props
  ...other
}) => {
```

This defines the component name and passses in all the `Props`.

### Define `componentClassName`

The first thing that appears inside the component export module is the `componentClassName`, which defines the CSS block for the component in addition to any modifier CSS class names using the [classnames library](https://www.npmjs.com/package/classnames).

```tsx
const componentClassName = classnames('cn-c-component-name', className, {
  'cn-c-component-name--lg': size === 'lg',
});
```

### Methods and Hooks (if applicable)

If a component requires

### Return statement

Finally, the `return` statement contains the JSX markup for the component and applies the `componentClassName` to the outermost element to be rendered in the DOM.

```tsx
return (
  <div className={componentClassName} {...other}>
    {children}
  </div>
);
```

## Component Rules and Considerations

### Exactly one component per directory and per folder

Components in this library exist in a flat structure so each component directory needs to contain exactly one component file. Certain components may require several components to properly function (for instance, a `Table` may consist of `TableRow` and `TableCell` subcomponents), and these components should live as siblings in the `components` directory.

### Compound Components

Certain components (such as `<Tabs />` and `<Table />`) require splitting up into smaller subcomponents.

By default, we err towards more centralized control over the component architecture in order to prevent undesired results (for instance, we don't want users to put a `<Card />` inside of `<Breadcrumbs />`). However, certain components will require more flexibility and will therefore be architected to be composible and flexible (such as `<Card>`).

#### Conventions for compound components

- Compound components are composed of a parent component (e.g. `<Card>`) and children component (e.g. `<CardHeader>` and `<CardFooter>`).
- Compound component children names must always begin with the parent name. A parent component `Table` means that all child components related to it must begin with `Table` (such as `TableBody`, `TableRow` and `TableCell`).
- Compound component children never have an associated `.scss` file. All styles pertaining to the compound component live with the parent (e.g. `Card.scss`).
- Compound components never have an associated `.stories.js` file as they rely on the parent component's stories to render properly.

### Prop Naming conventions

- \*_camelCase for multi-word props_ - \*
- **All props declared at top of `render` method** - this defines all the props available to a component in one place and keeps the rest of the component code cleaner (you don't have to repeat `this.props.[thing]` everywhere).

- Don't use ternaries for most things, especially blocks of JSX.

## Tools

- Prettier
- ESLint
- [TODO]

---

## Component API naming conventions <a name="api-naming"></a>

[Name of design system] follows specific front-end API naming conventions. Authoring a consistent API language provides many benefits:

- **More efficient development** - Because the API language is consistent across components, user developers can spend more time coding rather than reading API documentation. Library contributors don't have to think as much about component API naming either.
- **Shared vocuabulary between designers and developers** - When the code library and design library use the same language, designers and developers can spend more time collaborating rather than futzing over what things are named. This improves team velocity and product quality. It also positions the team to benefit from future tooling that can bring design and code closer together (something many startups and plugins are trying to solve right now!)
- **Future changes** - Utilizing a consistent language means that future changes and improvements are as easy as find-and-replace.

[Name of design system] adhreres to the following API naming conventions:

### Variants

- `variant` should be used for primary _stylistic_ variations of a component, such as (e.g. `<Card variant="bordered">` or `<Button variant="secondary">`). `variant` should be used if there is primarily one variable used to manipulate the component style.
- `inverted` should be used consistently for stylistic `variation`s that "invert" the color schemes (e.g. `inverted=true`) to work on a darker background.
- `size` should be used for adjusting size attributes (e.g. `<Button variant="secondary" size="sm">` or `<Button size="lg"`>). Default to `sm` and `lg`, with "md" being the default.
- `behavior` should be used for funcitonal variations of a pattern, such as `<Button-group behavior="stacked">` or `<Alert behavior="dismissable">`. Additional non-exclusive behaviors should be handled using boolean props prefixed with `is` (e.g. `isSticky` and `isDismissable`).
- `align` should be used for aligning content, and should include `left`, `center`, `right` if needed.

### Text, Labels, Titles

- Default to `text` for strings of text, such as `<Button text="First Name">`.
- For headings, default to `title`, such as `<PageHeader title="My Page Title">`.
- For form-related comnp, we use the semantic `label` or `legend`.

### Tag name

- If a component can be rendered as different html elements (e.g. `h1`, `h2`, `h3`, etc), name the prop `tagName`. For example `<Heading tagName="h2">` will render a `Heading` component with an `h2` applied to it.
