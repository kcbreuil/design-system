import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Logo } from './Logo';

export default {
  title: 'Molecules/Global/Logo',
  component: Logo,
} as ComponentMeta<typeof Logo>;

const Template: ComponentStory<typeof Logo> = args => <Logo {...args} />;

export const Default = Template.bind({});
Default.args = {
  src: 'https://via.placeholder.com/200x70',
  alt: 'Company Name',
};
