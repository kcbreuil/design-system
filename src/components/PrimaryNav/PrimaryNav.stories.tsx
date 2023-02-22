import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PrimaryNav } from './PrimaryNav';
import { PrimaryNavItem } from '../PrimaryNavItem/PrimaryNavItem';

export default {
  title: 'Molecules/Navigation/PrimaryNav',
  component: PrimaryNav,
  subcomponents: { PrimaryNavItem },
} as ComponentMeta<typeof PrimaryNav>;

const Template: ComponentStory<typeof PrimaryNav> = args => (
  <PrimaryNav {...args}>
    <PrimaryNavItem href="#" text="Nav Item" />
    <PrimaryNavItem href="#" text="Nav Item" isActive={true} />
    <PrimaryNavItem href="#" text="Nav Item" />
  </PrimaryNav>
);

export const Default = Template.bind({});
Default.args = {};
