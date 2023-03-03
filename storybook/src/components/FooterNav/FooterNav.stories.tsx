import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FooterNav } from './FooterNav';
import { FooterNavItem } from '../FooterNavItem/FooterNavItem';

export default {
  title: 'Molecules/Navigation/FooterNav',
  component: FooterNav,
  subcomponents: { FooterNavItem },
} as ComponentMeta<typeof FooterNav>;

const Template: ComponentStory<typeof FooterNav> = args => (
  <FooterNav {...args}>
    <FooterNavItem text="Footer Nav Item 1" href="#" />
    <FooterNavItem text="Footer Nav Item 2" href="#" />
    <FooterNavItem text="Footer Nav Item 3" href="#" />
    <FooterNavItem text="Footer Nav Item 4" href="#" />
  </FooterNav>
);

export const Default = Template.bind({});
Default.args = {};
