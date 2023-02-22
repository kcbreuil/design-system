import React from 'react';
import { Story, Meta, ComponentMeta, ComponentStory } from '@storybook/react';

import { Textarea, Props } from './Textarea';

export default {
  title: 'Atoms/Forms/Textarea',
  component: Textarea,
} as ComponentMeta<typeof Textarea>;

const Template: ComponentStory<typeof Textarea> = args => (
  <Textarea {...args} />
);

export const Default = Template.bind({});
Default.args = {};
