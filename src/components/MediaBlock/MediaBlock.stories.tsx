import React from 'react';
import { Story, Meta, ComponentStory, ComponentMeta } from '@storybook/react';

import { MediaBlock, Props } from './MediaBlock';
import { TextPassage } from '../TextPassage/TextPassage';
import { Heading } from '../Heading/Heading';

export default {
  title: 'Molecules/Blocks/MediaBlock',
  component: MediaBlock,
} as ComponentMeta<typeof MediaBlock>;

const Template: ComponentStory<typeof MediaBlock> = args => (
  <MediaBlock {...args}>
    <Heading className="cn-u-margin-bottom-md" tagName="h3">
      Media block title
    </Heading>
    <TextPassage>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
    </TextPassage>
  </MediaBlock>
);

export const Default = Template.bind({});
Default.args = {
  imgSrc: 'https://via.placeholder.com/600x400',
  imgAlt: 'placeholder image',
};

export const Reversed = Template.bind({});
Reversed.args = {
  variant: 'reversed',
  imgSrc: 'https://via.placeholder.com/600x400',
  imgAlt: 'placeholder image',
};
