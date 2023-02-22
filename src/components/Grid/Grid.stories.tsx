import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { Grid } from './Grid';
import { GridItem } from '../GridItem/GridItem';

export default {
  title: 'Molecules/Layout and Containers/Grid',
  component: Grid,
  subcomponents: { GridItem },
} as ComponentMeta<typeof Grid>;

const Template: ComponentStory<typeof Grid> = args => (
  <Grid {...args}>
    <GridItem>
      <div className="fpo cn-u-margin-top-none cn-u-margin-bottom-none">
        Grid Item
      </div>
    </GridItem>
    <GridItem>
      <div className="fpo cn-u-margin-top-none cn-u-margin-bottom-none">
        Grid Item
      </div>
    </GridItem>
    <GridItem>
      <div className="fpo cn-u-margin-top-none cn-u-margin-bottom-none">
        Grid Item
      </div>
    </GridItem>
    <GridItem>
      <div className="fpo cn-u-margin-top-none cn-u-margin-bottom-none">
        Grid Item
      </div>
    </GridItem>
    <GridItem>
      <div className="fpo cn-u-margin-top-none cn-u-margin-bottom-none">
        Grid Item
      </div>
    </GridItem>
    <GridItem>
      <div className="fpo cn-u-margin-top-none cn-u-margin-bottom-none">
        Grid Item
      </div>
    </GridItem>
  </Grid>
);

export const Default = Template.bind({});
Default.args = {};

export const SideBySide = Template.bind({});
SideBySide.args = { variant: 'side-by-side' };

export const TwoUpGrid = Template.bind({});
TwoUpGrid.args = { variant: '2up' };

export const OneToThreeUpGrid = Template.bind({});
OneToThreeUpGrid.args = { variant: '1-3up' };

export const ThreeUpGrid = Template.bind({});
ThreeUpGrid.args = { variant: '3up' };

export const OneToTwoToFourUpGrid = Template.bind({});
OneToTwoToFourUpGrid.args = { variant: '1-2-4up' };

export const FourUpGrid = Template.bind({});
FourUpGrid.args = { variant: '4up' };
