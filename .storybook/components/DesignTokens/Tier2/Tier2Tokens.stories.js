import React from 'react';
import { Tier2Borders } from './Borders';
import { ColorsBackground } from './ColorsBackground';
import { ColorsContent } from './ColorsContent';
import { ColorsBorders } from './ColorsBorders';
import { Tier2Forms } from './Forms';
import { Tier2Shadows } from './Shadows';
import { Tier2TypographyUsage } from './TypographyUsage';

export default {
  title: 'Design Tokens/Tier 2: Usage',
  component: Tier2Borders,
};

export const Borders = () => <Tier2Borders />;

export const BackgroundColors = () => <ColorsBackground />;

export const BorderColors = () => <ColorsBorders />;

export const ContentColors = () => <ColorsContent />;

export const Forms = () => <Tier2Forms />;

export const Shadows = () => <Tier2Shadows />;

export const TypographyUsage = () => <Tier2TypographyUsage />;
