import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Alert } from './Alert';
import { AlertBody } from '../AlertBody/AlertBody';
import { AlertFooter } from '../AlertFooter/AlertFooter';
import { TextPassage } from '../TextPassage/TextPassage';
import { LayoutLinelengthContainer } from '../LayoutLinelengthContainer/LayoutLinelengthContainer';
import { Heading } from '../Heading/Heading';
import { Button } from '../Button/Button';

export default {
  title: 'Molecules/Messaging/Alert',
  component: Alert,
  subcomponents: { AlertBody, AlertFooter },
} as ComponentMeta<typeof Alert>;

const Template: ComponentStory<typeof Alert> = args => (
  <Alert {...args}>
    <AlertBody>
      <LayoutLinelengthContainer>
        <Heading tagName="h2" size={4} className="cn-u-margin-bottom-sm">
          This is a title
        </Heading>
      </LayoutLinelengthContainer>
      <TextPassage>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex
        </p>
      </TextPassage>
    </AlertBody>
  </Alert>
);

const TitleOnlyTemplate: ComponentStory<typeof Alert> = args => (
  <Alert {...args}>
    <AlertBody>
      <LayoutLinelengthContainer>
        <Heading tagName="h2" size={4}>
          This is a title
        </Heading>
      </LayoutLinelengthContainer>
    </AlertBody>
  </Alert>
);

const DescriptionOnlyTemplate: ComponentStory<typeof Alert> = args => (
  <Alert {...args}>
    <AlertBody>
      <TextPassage>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex
        </p>
      </TextPassage>
    </AlertBody>
  </Alert>
);

const InlineTemplate: ComponentStory<typeof Alert> = args => (
  <Alert {...args}>
    <AlertBody>
      <LayoutLinelengthContainer>
        <Heading tagName="h2" size={4}>
          This is a title
        </Heading>
      </LayoutLinelengthContainer>
    </AlertBody>
    <AlertFooter>
      <Button
        variant="bare"
        text="Do this thing"
        iconPosition="after"
        iconName="arrow-narrow-right"
      />
    </AlertFooter>
  </Alert>
);

const LoadingTemplate: ComponentStory<typeof Alert> = args => (
  <Alert {...args}>
    <AlertBody>
      <LayoutLinelengthContainer>
        <Heading tagName="h2" size={4}>
          This is a title
        </Heading>
      </LayoutLinelengthContainer>
    </AlertBody>
  </Alert>
);

const ResolvedLoadingTemplate: ComponentStory<typeof Alert> = args => (
  <Alert {...args}>
    <AlertBody>
      <LayoutLinelengthContainer>
        <Heading tagName="h2" size={4}>
          This is a title
        </Heading>
      </LayoutLinelengthContainer>
    </AlertBody>
    <AlertFooter>
      <Button variant="bare" text="View" className="cn-u-margin-right-sm" />
    </AlertFooter>
  </Alert>
);

export const Default = Template.bind({});
Default.args = { iconName: 'information-circle' };

export const Success = Template.bind({});
Success.args = {
  variant: 'success',
  iconName: 'check-circle',
  title: 'This is a title',
};

export const Warning = Template.bind({});
Warning.args = {
  variant: 'warning',
  iconName: 'exclamation-circle',
  title: 'This is a title',
};

export const Error = Template.bind({});
Error.args = {
  variant: 'error',
  iconName: 'x-circle',
  title: 'This is a title',
};

export const Dismissible = Template.bind({});
Dismissible.args = {
  dismissible: true,
  iconName: 'information-circle',
  title: 'This is a title',
};

export const TitleOnly = TitleOnlyTemplate.bind({});
TitleOnly.args = {
  dismissible: true,
  iconName: 'information-circle',
  title: 'This is a title',
};

export const DescriptionOnly = DescriptionOnlyTemplate.bind({});
DescriptionOnly.args = {
  dismissible: true,
  iconName: 'information-circle',
  title: 'This is a title',
};
