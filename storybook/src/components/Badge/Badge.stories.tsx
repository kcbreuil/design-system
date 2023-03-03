import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Badge } from './Badge';

export default {
  title: 'Molecules/Messaging/Badge',
  component: Badge,
} as ComponentMeta<typeof Badge>;

const Template: ComponentStory<typeof Badge> = args => (
  <Badge text="Badge" {...args} />
);

export const Default = Template.bind({});
Default.args = {};

export const Warning = Template.bind({});
Warning.args = { variant: 'warning' };

export const Error = Template.bind({});
Error.args = { variant: 'error' };

export const Success = Template.bind({});
Success.args = { variant: 'success' };
