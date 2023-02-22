import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Fieldset } from './Fieldset';

export default {
  title: 'Atoms/Forms/Fieldset',
  component: Fieldset,
} as ComponentMeta<typeof Fieldset>;

const Template: ComponentStory<typeof Fieldset> = args => (
  <Fieldset {...args}>
    <div className="fpo">Children</div>
  </Fieldset>
);

export const Default = Template.bind({});
Default.args = { legend: 'Fieldset Legend' };
