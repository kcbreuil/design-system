import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TextField } from './TextField';
import { Button } from '../Button/Button';

export default {
  title: 'Molecules/Forms/TextField',
  component: TextField,
} as ComponentMeta<typeof TextField>;

const Template: ComponentStory<typeof TextField> = args => (
  <TextField {...args} />
);

const InvertedTemplate: ComponentStory<typeof TextField> = args => (
  <div style={{ padding: '1rem', background: '#000' }}>
    <TextField {...args} />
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
  fieldNote: 'This is a fieldnote for an optional text field.',
};

export const HideLabel = Template.bind({});
HideLabel.args = {
  hideLabel: true,
};

export const InputWithin = () => {
  return (
    <div>
      <TextField
        type="text"
        inputWithin={<Button variant="bare" size="sm" text="Button" />}
      />
    </div>
  );
};
