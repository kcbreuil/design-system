import { ComponentMeta, ComponentStory } from '@storybook/react';

import React from 'react';
import { Card } from './Card';
import { CardHeader } from '../CardHeader/CardHeader';
import { CardBody } from '../CardBody/CardBody';
import { CardFooter } from '../CardFooter/CardFooter';

export default {
  title: 'Molecules/Blocks/Card',
  component: Card,
  subcomponents: { CardHeader, CardBody, CardFooter },
} as ComponentMeta<typeof Card>;

const Template: ComponentStory<typeof Card> = args => (
  <Card {...args}>
    <CardHeader>
      <div className="fpo">Card Header</div>
    </CardHeader>
    <CardBody>
      <div className="fpo">Card Body</div>
    </CardBody>
    <CardFooter>
      <div className="fpo">Card Footer</div>
    </CardFooter>
  </Card>
);

export const Default = Template.bind({});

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
