import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { UtilityNav } from './UtilityNav';
import { UtilityNavItem } from '../UtilityNavItem/UtilityNavItem';

export default {
  title: 'Molecules/Navigation/UtilityNav',
  component: UtilityNav,
  subcomponents: { UtilityNavItem },
} as ComponentMeta<typeof UtilityNav>;

const Template: ComponentStory<typeof UtilityNav> = args => (
  <UtilityNav {...args}>
    <UtilityNavItem href="#" text="Utility nav"></UtilityNavItem>
    <UtilityNavItem href="#" text="Utility nav"></UtilityNavItem>
    <UtilityNavItem href="#" text="Utility nav"></UtilityNavItem>
  </UtilityNav>
);

export const Default = Template.bind({});
Default.args = {};
