import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Section } from './Section';

export default {
  title: 'Organisms/Sections/Section',
  component: Section,
} as ComponentMeta<typeof Section>;

const Template: ComponentStory<typeof Section> = args => (
  <Section {...args}>
    This is the section body, where you can put any content or include other
    components.
  </Section>
);

export const Default = Template.bind({});
Default.args = { title: 'Section Title' };

export const WithDescription = Template.bind({});
WithDescription.args = {
  title: 'Section Title',
  description: 'This is a description of what the section is',
};

export const Center = Template.bind({});
Center.args = {
  align: 'center',
  title: 'Section Title',
  description: 'This is a description of what the section is',
};
