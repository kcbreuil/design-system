import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonGroup } from './ButtonGroup';
import { Button } from '../Button/Button';

export default {
  title: 'Organisms/Buttons/ButtonGroup',
  component: ButtonGroup,
} as ComponentMeta<typeof ButtonGroup>;

const Template: ComponentStory<typeof ButtonGroup> = args => (
  <ButtonGroup {...args}>
    <Button variant="primary" text="Primary Button" />
    <Button text="Secondary Button" />
  </ButtonGroup>
);

export const Default = Template.bind({});
Default.args = {};

export const Responsive = Template.bind({});
Responsive.args = { behavior: 'responsive' };

export const Stacked = Template.bind({});
Stacked.args = { behavior: 'stacked' };
