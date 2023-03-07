
import React from 'react';
import { Story, Meta } from '@storybook/react';

import { Banner, Props } from './Banner';
import { Button } from '../../../src/components/Button/Button';
import { TextPassage } from '../../../src/components/TextPassage/TextPassage';
import { LogoImage } from '../../../src/components/LogoImage/LogoImage';

export default {
	title: 'Recipes/Banner',
	component: Banner,
} as Meta;

const Template: Story<Props> = (args) => (
	<Banner {...args}>
		<LogoImage src="https://via.placeholder.com/200x70" />
		<Button text="This is a button" variant="primary" className="cn-u-margin-top-lg"/>
		<TextPassage className="cn-u-margin-top-lg">
			A text passage contains arbitrary text that might come from a CMS. It should live within a container that caps the line length of the text to avoid a straining reading experience.
		</TextPassage>
	</Banner>
);

export const Default = Template.bind({});
Default.args = {
};
