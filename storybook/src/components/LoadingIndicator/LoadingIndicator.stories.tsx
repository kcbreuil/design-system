import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LoadingIndicator } from './LoadingIndicator';

export default {
  title: 'Atoms/Messaging/LoadingIndicator',
  component: LoadingIndicator,
} as ComponentMeta<typeof LoadingIndicator>;

const Template: ComponentStory<typeof LoadingIndicator> = args => (
  <LoadingIndicator {...args} />
);

export const Default = Template.bind({});
Default.args = {};
