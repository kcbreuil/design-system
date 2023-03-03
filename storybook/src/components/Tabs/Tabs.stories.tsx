import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Tabs } from './Tabs';
import { Tab } from '../Tab/Tab';
import { TextPassage } from '../TextPassage/TextPassage';

export default {
  title: 'Organisms/Interactive/Tabs',
  component: Tabs,
  subcomponents: { Tab },
} as ComponentMeta<typeof Tabs>;

const Template: ComponentStory<typeof Tabs> = args => (
  <Tabs {...args}>
    <Tab title="Tab 1">
      <TextPassage>
        <h3>Tab 1</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex{' '}
        </p>
      </TextPassage>
    </Tab>

    <Tab title="Tab 2">
      <TextPassage>
        <h3>Tab 2</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex{' '}
        </p>
      </TextPassage>
    </Tab>

    <Tab title="Tab 3">
      <TextPassage>
        <h3>Tab 3</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex{' '}
        </p>
      </TextPassage>
    </Tab>
  </Tabs>
);

export const Default = Template.bind({});
Default.args = {};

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
