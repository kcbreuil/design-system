import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Layout } from './Layout';
import { LayoutSection } from '../LayoutSection/LayoutSection';

export default {
  title: 'Molecules/Layout and Containers/Layout',
  component: Layout,
  subcomponents: { LayoutSection },
} as ComponentMeta<typeof Layout>;

const Template: ComponentStory<typeof Layout> = args => (
  <Layout {...args}>
    <LayoutSection>
      <div className="fpo">Layout Section</div>
    </LayoutSection>
    <LayoutSection>
      <div className="fpo">Layout Section</div>
    </LayoutSection>
  </Layout>
);

export const Default = Template.bind({});
Default.args = {};

export const RideSidebar = Template.bind({});
RideSidebar.args = {
  variant: 'right-sidebar',
};
