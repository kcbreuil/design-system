import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { LinkList } from './LinkList';
import { LinkListItem } from '../LinkListItem/LinkListItem';

export default {
  title: 'Molecules/Navigation/LinkList',
  component: LinkList,
  subcomponents: { LinkListItem },
} as ComponentMeta<typeof LinkList>;

const Template: ComponentStory<typeof LinkList> = args => (
  <LinkList {...args}>
    <LinkListItem text="Link List Item 1" href="#" />
    <LinkListItem text="Link List Item 2" href="#" />
    <LinkListItem text="Link List Item 3" href="#" />
  </LinkList>
);

const IconAfter: ComponentStory<typeof LinkList> = args => (
  <LinkList {...args}>
    <LinkListItem
      text="Link List Item 1"
      href="#"
      iconPosition="after"
      iconName="chevron-right"
    />
    <LinkListItem
      text="Link List Item 2"
      href="#"
      iconPosition="after"
      iconName="chevron-right"
    />
    <LinkListItem
      text="Link List Item 3"
      href="#"
      iconPosition="after"
      iconName="chevron-right"
    />
  </LinkList>
);

export const Default = Template.bind({});
Default.args = {};

export const Lined = Template.bind({});
Lined.args = {
  variant: 'lined',
};

export const Small = Template.bind({});
Small.args = {
  size: 'sm',
};

export const Horizontal = Template.bind({});
Horizontal.args = {
  behavior: 'horizontal',
};

export const Responsive = Template.bind({});
Responsive.args = {
  behavior: 'responsive',
};

export const IconAfterText = IconAfter.bind({});
IconAfterText.args = {};

export const Inverted = Template.bind({});
Inverted.args = {
  inverted: true,
};
Inverted.decorators = [
  Story => (
    <div style={{ backgroundColor: 'black', padding: '1rem' }}>
      <Story />
    </div>
  ),
];
