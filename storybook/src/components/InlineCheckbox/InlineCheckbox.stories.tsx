import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { InlineCheckbox } from './InlineCheckbox';

export default {
  title: 'Molecules/Forms/InlineCheckbox',
  component: InlineCheckbox,
} as ComponentMeta<typeof InlineCheckbox>;

const Template: ComponentStory<typeof InlineCheckbox> = args => (
  <InlineCheckbox {...args} />
);

export const Default = Template.bind({});
Default.args = {
  name: 'inlinecheckbox',
  label: 'Inline checkbox label',
};

export const Checked = Template.bind({});
Checked.args = {
  name: 'inlinecheckbox',
  label: 'Inline checkbox label',
  checked: true,
};

export const VisuallyHideLabel = Template.bind({});
VisuallyHideLabel.args = {
  name: 'inlinecheckbox',
  label: 'Inline checkbox label',
  hideLabel: true,
};

export const Indeterminate = Template.bind({});
Indeterminate.args = {
  name: 'inlinecheckbox',
  label: 'Indeterminate checkbox',
  indeterminate: true,
};
