import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LogoImage } from './LogoImage';

export default {
  title: 'Molecules/Global/LogoImage',
  component: LogoImage,
} as ComponentMeta<typeof LogoImage>;

const Template: ComponentStory<typeof LogoImage> = args => (
  <LogoImage {...args} />
);

export const Default = Template.bind({});
Default.args = {
  src: 'https://via.placeholder.com/200x70',
};
