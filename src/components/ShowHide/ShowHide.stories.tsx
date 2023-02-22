import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { expect } from '@storybook/jest';
import { ShowHide } from './ShowHide';
import { Button } from '../Button/Button';
import { userEvent, within } from '@storybook/testing-library';

export default {
  title: 'Molecules/Interactive/ShowHide',
  component: ShowHide,
} as ComponentMeta<typeof ShowHide>;

const Template: ComponentStory<typeof ShowHide> = args => (
  <div style={{ margin: '10rem' }}>
    <ShowHide
      trigger={
        <Button type="button" iconName="chevron-down" iconPosition="after" />
      }
      {...args}
    >
      <div className="fpo">Hidden Content</div>
    </ShowHide>
  </div>
);

export const Default = Template.bind({});
Default.args = { text: 'Actions' };
Default.play = async ({ canvasElement }) => {
  const showHideContent = within(canvasElement).getByText(/hidden content/i);
  const showHideButton = within(canvasElement).getByRole('button', {
    name: /actions/i,
  });

  // Click the show hide button to show the content
  await userEvent.click(showHideButton);
  // // Check if show-hide content has been opened
  await expect(showHideContent).toBeVisible();
  // Click the show hide button to hide the content
  await userEvent.click(showHideButton);
  // Check if show-hide content has been closed
  await expect(showHideContent).not.toBeVisible();
  // Click the show hide button to show the content
  await userEvent.click(showHideButton);
  // Hit the escape key to hide the content
  // await userEvent.keyboard('{esc}');
  // Check if show-hide content has been closed
  await expect(showHideContent).not.toBeVisible();
};
