import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { DrawerExample } from './DrawerExample';

export default {
  title: 'Organisms/Interactive/Drawer',
  component: DrawerExample,
} as ComponentMeta<typeof DrawerExample>;

const Template: ComponentStory<typeof DrawerExample> = args => (
  <DrawerExample {...args} />
);

export const Default = Template.bind({});
Default.args = {};
