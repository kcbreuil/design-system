import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Band } from './Band';

export default {
  title: 'Molecules/Layout and Containers/Band',
  component: Band,
} as ComponentMeta<typeof Band>;

const Template: ComponentStory<typeof Band> = args => (
  <Band {...args}>Hello World</Band>
);

export const Default = Template.bind({});

Default.args = {};

export const Brand = Template.bind({});
Brand.args = { variant: 'brand' };
