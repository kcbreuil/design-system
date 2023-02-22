import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Hr, Props } from './Hr';

export default {
  title: 'Atoms/Text/Hr',
  component: Hr,
} as ComponentMeta<typeof Hr>;

const Template: ComponentStory<typeof Hr> = args => <Hr {...args} />;

export const Default = Template.bind({});
Default.args = {};

export const Large = Template.bind({});
Large.args = {
  size: 'lg',
};

export const Brand = Template.bind({});
Brand.args = {
  variant: 'brand',
};
