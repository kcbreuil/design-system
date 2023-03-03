import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { NavContainer } from './NavContainer';
import { PrimaryNav } from '../PrimaryNav/PrimaryNav';
import { PrimaryNavItem } from '../PrimaryNavItem/PrimaryNavItem';
import { UtilityNav } from '../UtilityNav/UtilityNav';
import { UtilityNavItem } from '../UtilityNavItem/UtilityNavItem';

export default {
  title: 'Molecules/Global/NavContainer',
  component: NavContainer,
} as ComponentMeta<typeof NavContainer>;

const Template: ComponentStory<typeof NavContainer> = args => (
  <NavContainer {...args}>
    <PrimaryNav>
      <PrimaryNavItem href="#" text="Nav Item" />
      <PrimaryNavItem href="#" text="Nav Item" isActive={true} />
      <PrimaryNavItem href="#" text="Nav Item" />
    </PrimaryNav>
    <UtilityNav>
      <UtilityNavItem text="Utility Nav"></UtilityNavItem>
    </UtilityNav>
  </NavContainer>
);

export const Default = Template.bind({});
Default.args = {};
