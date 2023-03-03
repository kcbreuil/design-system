import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ModalExample } from './ModalExample';

export default {
  title: 'Organisms/Interactive/Modal',
  component: ModalExample,
} as ComponentMeta<typeof ModalExample>;

const Template: ComponentStory<typeof ModalExample> = args => (
  <ModalExample {...args} />
);

export const Default = Template.bind({});
Default.args = {};

export const Small = Template.bind({});
Small.args = { size: 'sm' };

export const Large = Template.bind({});
Large.args = { size: 'lg' };
