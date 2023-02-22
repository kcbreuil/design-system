import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Feature } from './Feature';
import { Heading } from '../Heading/Heading';
import { TextPassage } from '../TextPassage/TextPassage';

export default {
  title: 'Molecules/Blocks/Feature',
  component: Feature,
} as ComponentMeta<typeof Feature>;

const Template: ComponentStory<typeof Feature> = args => (
  <Feature {...args}>
    <Heading tagName="h2">Feature title</Heading>
    <TextPassage className="cn-u-margin-top-md">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
    </TextPassage>
  </Feature>
);

export const Default = Template.bind({});
Default.args = {
  imgSrc: 'https://via.placeholder.com/450x500.png',
  imgAlt: 'Placeholder Text',
  title: 'Feature Title',
  text: 'This is a button',
};
