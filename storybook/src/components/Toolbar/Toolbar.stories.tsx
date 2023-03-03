import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Toolbar } from './Toolbar';
import { ToolbarItem } from '../ToolbarItem/ToolbarItem';

export default {
  title: 'Organisms/Toolbars/Toolbar',
  component: Toolbar,
  subcomponents: { ToolbarItem },
} as ComponentMeta<typeof Toolbar>;

const Template: ComponentStory<typeof Toolbar> = args => (
  <Toolbar {...args}>
    <ToolbarItem>
      <div className="fpo cn-u-margin-none">Left</div>
    </ToolbarItem>
    <ToolbarItem>
      <div className="fpo cn-u-margin-none">Left</div>
    </ToolbarItem>
    <ToolbarItem>
      <div className="fpo cn-u-margin-none">Left</div>
    </ToolbarItem>
    <ToolbarItem align="right">
      <div className="fpo cn-u-margin-none">Right</div>
    </ToolbarItem>
  </Toolbar>
);

export const Default = Template.bind({});
Default.args = {};

export const Bare = Template.bind({});
Bare.args = { variant: 'bare' };

export const AlignTop = Template.bind({});
AlignTop.args = { verticalAlign: 'top' };

export const AlignBottom = Template.bind({});
AlignBottom.args = { verticalAlign: 'bottom' };
