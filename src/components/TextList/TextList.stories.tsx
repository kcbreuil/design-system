import React from 'react';
import { Story, Meta, ComponentMeta, ComponentStory } from '@storybook/react';

import { TextList, Props } from './TextList';
import { TextListItem } from '../TextListItem/TextListItem';

export default {
  title: 'Molecules/Lists/TextList',
  component: TextList,
  subcomponents: { TextListItem },
} as ComponentMeta<typeof TextList>;

const Template: ComponentStory<typeof TextList> = args => (
  <TextList {...args}>
    <TextListItem>Text list item 1</TextListItem>
    <TextListItem>Text list item 2</TextListItem>
    <TextListItem>Text list item 3</TextListItem>
    <TextListItem>Text list item 4</TextListItem>
  </TextList>
);

export const Default = Template.bind({});
Default.args = {};

export const Inverted = Template.bind({});
Inverted.decorators = [
  Story => (
    <div style={{ backgroundColor: 'black', padding: '1rem' }}>
      <Story />
    </div>
  ),
];
Inverted.args = {
  inverted: true,
};

export const OrderedList = Template.bind({});
OrderedList.args = { tagName: 'ol' };

export const Small = Template.bind({});
Small.args = { size: 'sm' };

export const Inline = Template.bind({});
Inline.args = { variant: 'inline' };
