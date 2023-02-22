import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LayoutContainer } from './LayoutContainer';

export default {
  title: 'Molecules/Layout and Containers/Layout Container',
  component: LayoutContainer,
} as ComponentMeta<typeof LayoutContainer>;

const Template: ComponentStory<typeof LayoutContainer> = args => (
  <LayoutContainer {...args}>
    <div className="fpo">Layout container</div>
  </LayoutContainer>
);

export const Default = Template.bind({});
Default.args = {};
