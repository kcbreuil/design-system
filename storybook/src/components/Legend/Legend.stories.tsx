import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Legend } from './Legend';

export default {
  title: 'Atoms/Forms/Legend',
  component: Legend,
} as ComponentMeta<typeof Legend>;

const Template: ComponentStory<typeof Legend> = args => <Legend {...args} />;

export const Default = Template.bind({});
Default.args = { text: 'Legend', required: true };

export const Optional = Template.bind({});
Optional.args = { text: 'Legend', required: false };
