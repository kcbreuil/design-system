import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Hero } from './Hero';
import { TextPassage } from '../TextPassage/TextPassage';
import { Heading } from '../Heading/Heading';

export default {
  title: 'Molecules/Blocks/Hero',
  component: Hero,
} as ComponentMeta<typeof Hero>;

const Template: ComponentStory<typeof Hero> = args => (
  <Hero {...args}>
    <Heading tagName="h1">Hero title</Heading>
    <TextPassage className="cn-u-margin-top-lg">
      This is the hero description
    </TextPassage>
  </Hero>
);

export const Default = Template.bind({});
Default.args = {
  imgSrc: 'https://via.placeholder.com/1200x650',
  imgAlt: 'Hero Alt Txt',
};
