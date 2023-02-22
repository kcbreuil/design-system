import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Tags } from './Tags';
import { TagsItem } from '../TagsItem/TagsItem';

export default {
  title: 'Molecules/Messaging/Tags',
  component: Tags,
  subcomponents: { TagsItem },
} as ComponentMeta<typeof Tags>;

const Template: ComponentStory<typeof Tags> = args => (
  <Tags {...args}>
    <TagsItem text="Tag 1"></TagsItem>
    <TagsItem text="Tag 2"></TagsItem>
    <TagsItem text="Tag 3"></TagsItem>
  </Tags>
);

const DismissibleTemplate: ComponentStory<typeof Tags> = args => (
  <Tags {...args}>
    <TagsItem dismissible={true} text="Tag 1"></TagsItem>
    <TagsItem dismissible={true} text="Tag 2"></TagsItem>
    <TagsItem dismissible={true} text="Tag 3"></TagsItem>
  </Tags>
);

export const Default = Template.bind({});
Default.args = {};

export const Dismissible = DismissibleTemplate.bind({});
Dismissible.args = {};
