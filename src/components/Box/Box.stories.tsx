import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Box } from './Box';

export default {
  title: 'Molecules/Blocks/Box',
  component: Box,
} as ComponentMeta<typeof Box>;

const Template: ComponentStory<typeof Box> = args => (
  <Box {...args}>A Box is a generic bordered container for content.</Box>
);

export const Default = Template.bind({});
Default.args = {};

export const Flush = Template.bind({});
Flush.args = { styleModifier: 'flush' };

export const Centered = Template.bind({});
Centered.args = { align: 'center' };
