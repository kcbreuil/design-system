import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TextareaField } from './TextareaField';

export default {
  title: 'Molecules/Forms/TextareaField',
  component: TextareaField,
} as ComponentMeta<typeof TextareaField>;

const Template: ComponentStory<typeof TextareaField> = args => (
  <TextareaField {...args} />
);

const InvertedTemplate: ComponentStory<typeof TextareaField> = args => (
  <div style={{ padding: '1rem', background: '#000' }}>
    <TextareaField {...args} />
  </div>
);

export const Default = Template.bind({});
Default.args = {
  fieldNote: 'This is a fieldnote.',
};

export const Inverted = InvertedTemplate.bind({});
Inverted.args = {
  inverted: true,
  fieldNote: 'This is a fieldnote.',
};

export const Error = Template.bind({});
Error.args = {
  isError: true,
  fieldNote: 'This is a fieldnote with an error.',
};

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};

export const Optional = Template.bind({});
Optional.args = {
  required: false,
  fieldNote: 'This is a fieldnote for an optional textarea field.',
};

export const HideLabel = Template.bind({});
HideLabel.args = {
  hideLabel: true,
};
