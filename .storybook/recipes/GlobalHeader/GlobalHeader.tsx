import React from 'react';
import classnames from 'classnames';
import { Header } from '../../../src/components/Header/Header';
import { Logo } from '../../../src/components/Logo/Logo';
import { NavContainer } from '../../../src/components/NavContainer/NavContainer';
import { PrimaryNav } from '../../../src/components/PrimaryNav/PrimaryNav';
import { PrimaryNavItem } from '../../../src/components/PrimaryNavItem/PrimaryNavItem';
import { UtilityNav } from '../../../src/components/UtilityNav/UtilityNav';
import { UtilityNavItem } from '../../../src/components/UtilityNavItem/UtilityNavItem';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
}

/**
 * Primary UI component for user interaction
 */
export const GlobalHeader: React.FC<Props> = ({ className, ...other }) => {
  const componentClassName = classnames('c-app-header', className, {});
  return (
    <Header behavior="sticky" className={componentClassName} {...other}>
      <Logo href="#" />
      <NavContainer>
        <PrimaryNav>
          <PrimaryNavItem href="#" text="Nav Item 1" />
          <PrimaryNavItem href="#" text="Nav Item 2" />
          <PrimaryNavItem href="#" text="Nav Item 3" />
        </PrimaryNav>
        <UtilityNav>
          <UtilityNavItem text="Utility Nav Item"></UtilityNavItem>
        </UtilityNav>
      </NavContainer>
    </Header>
  );
};
