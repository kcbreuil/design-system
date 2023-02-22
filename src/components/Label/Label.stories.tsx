import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Label } from './Label';

export default {
  title: 'Atoms/Forms/Label',
  component: Label,
} as ComponentMeta<typeof Label>;

const Template: ComponentStory<typeof Label> = args => <Label {...args} />;

const InvertedTemplate: ComponentStory<typeof Label> = args => (
  <div style={{ padding: '1rem', background: '#000' }}>
    <Label {...args} />
  </div>
);

export const Default = Template.bind({});
Default.args = { text: 'Label', required: true };

export const Optional = Template.bind({});
Optional.args = { text: 'Label', required: false };

export const Inverted = InvertedTemplate.bind({});
Inverted.args = { inverted: true, text: 'Label', required: true };
