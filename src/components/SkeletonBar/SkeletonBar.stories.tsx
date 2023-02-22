import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { SkeletonBar } from './SkeletonBar';

export default {
  title: 'Molecules/Blocks/SkeletonBar',
  component: SkeletonBar,
} as ComponentMeta<typeof SkeletonBar>;

const Template: ComponentStory<typeof SkeletonBar> = args => (
  <SkeletonBar {...args} />
);

export const Default = Template.bind({});
Default.args = {};

export const Small = Template.bind({});
Small.args = { size: 'sm' };

export const Large = Template.bind({});
Large.args = { size: 'lg' };

export const XL = Template.bind({});
XL.args = { size: 'xl' };
