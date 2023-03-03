import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LayoutLinelengthContainer } from './LayoutLinelengthContainer';

export default {
  title: 'Molecules/Layout and Containers/Linelength Container',
  component: LayoutLinelengthContainer,
} as ComponentMeta<typeof LayoutLinelengthContainer>;

const Template: ComponentStory<typeof LayoutLinelengthContainer> = args => (
  <LayoutLinelengthContainer {...args}>
    <p>
      A Linelength Container caps the width of the content to a comfortable
      reading width.
    </p>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat.
    </p>
  </LayoutLinelengthContainer>
);

export const Default = Template.bind({});
Default.args = {};
