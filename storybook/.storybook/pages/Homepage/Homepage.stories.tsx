import React from 'react';
import { Meta } from '@storybook/react';

import { Homepage } from './Homepage';

export default {
  title: 'Pages/Homepage',
  component: Homepage,
} as Meta;

export const DefaultHomepage = () => <Homepage />;
