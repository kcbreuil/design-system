import React, { ReactNode, useState } from 'react';

import classnames from 'classnames';
import { Button } from '../Button/Button';
import { LayoutContainer } from '../LayoutContainer/LayoutContainer';

export interface HeaderProps {
  /**
   * Behavior variants
   * - **relative** (default) yields a Header whose position is styled "relative".
   * - **sticky** yields a Header whose position is styled "sticky".
   */
  behavior?: 'relative' | 'sticky';
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Child node(s) that can be nested inside component. `PrimaryNavItem` the only permissible children of the PrimaryNav
   */
  children?: ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  behavior = 'relative',
  className,
  children,
  ...other
}) => {
  const [isActive, setisActive] = useState(false);

  const toggleMenu = () => {
    setisActive(!isActive);
  };

  const componentClassName = classnames('cn-c-header', className, {
    'cn-is-active': isActive,
    'cn-c-header--sticky': behavior === 'sticky',
  });

  return (
    <header role="banner" className={componentClassName} {...other}>
      <LayoutContainer className="cn-c-header__inner">
        {children}
        <Button
          className="cn-c-header__menu-button"
          variant="bare"
          text={isActive ? 'Close' : 'Menu'}
          iconPosition="before"
          iconName={isActive ? 'x' : 'menu'}
          inverted={true}
          onClick={toggleMenu}
        />
      </LayoutContainer>
    </header>
  );
};
