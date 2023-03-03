import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Main } from './Main';

export default {
  title: 'Molecules/Layout and Containers/Main',
  component: Main,
} as ComponentMeta<typeof Main>;

const Template: ComponentStory<typeof Main> = args => (
  <Main {...args}>
    <div className="fpo">Main element</div>
  </Main>
);

export const Default = Template.bind({});
Default.args = {};
