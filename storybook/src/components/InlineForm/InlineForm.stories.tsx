import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { InlineForm } from './InlineForm';

export default {
  title: 'Organisms/Forms/InlineForm',
  component: InlineForm,
} as ComponentMeta<typeof InlineForm>;

const Template: ComponentStory<typeof InlineForm> = args => (
  <InlineForm {...args} />
);

export const Default = Template.bind({});
Default.args = {
  label: 'Search',
  method: 'post',
  action: 'http://google.com',
  placeholder: 'Placeholder',
  buttonText: 'Action',
};
