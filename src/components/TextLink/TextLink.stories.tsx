import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { TextLink } from './TextLink';

export default {
  title: 'Atoms/Text/TextLink',
  component: TextLink,
} as ComponentMeta<typeof TextLink>;

const Template: ComponentStory<typeof TextLink> = args => (
  <TextLink {...args}>Text link</TextLink>
);

export const Default = Template.bind({});
Default.args = { href: '#' };

export const Inverted = Template.bind({});
Inverted.args = { inverted: true, href: '#' };
Inverted.decorators = [
  Story => (
    <div style={{ backgroundColor: 'black', padding: '1rem' }}>
      <Story />
    </div>
  ),
];
