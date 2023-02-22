# Typography

Typography in [Name of design system] follows [the same structure as design tokens](./TOKENS.md), with the exception that typography operates as a _cluster_ of typography-specific style properties rather than a single style property.

## Tier 1: Typography values

Typography-specific design tokens are found in `design-tokens/tier-1-definitions/typography.json` and define these properties:

- `font-size`
- `font-family`
- `font-weight`
- `line-height`

These token values are _never to be used_ directly by components; these token values are assembled into typography presets.

## Tier 1: Typography presets

[Sass mixins](https://sass-lang.com/documentation/at-rules/mixin) are used to cluster typography-specific tokens together into [typography presets](https://superfriendlydesign.systems/articles/typography-in-design-systems/). For example:

```scss
// typography-presets.scss
@mixin cn-typography-preset-1() {
  font-family: var(--cn-font-family-secondary);
  font-weight: var(--cn-font-weight-bold);
  font-size: var(--cn-font-size-xxl);
  line-height: var(--cn-line-height-sm-2);
  letter-spacing: normal;
  text-transform: none;
}
```

Just as with other Tier 1 tokens, typography presets shouldn't be used directly by components. Typography presets are mapped to specific semantic usage at the Tier 2 level.

## Tier 2: Typography usage

Tier 2 typography values take the typography presets defined at the Tier 2 level and map them to a semantic usage value like so:

```scss
// typography-usage.scss
@mixin cn-theme-typography-body-text-sm() {
  @include cn-typography-preset-6();
}
```

These semantic values are then included in each component's style file:

```scss
.cn-c-breadcrumbs {
  @include cn-theme-typography-body-sm();
}
```
