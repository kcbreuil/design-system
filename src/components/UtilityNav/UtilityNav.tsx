import { nanoid } from 'nanoid';
import classnames from 'classnames';
import React, { ReactNode, useEffect, useState } from 'react';

export interface Props {
  /**
   * aria-label for `nav` element to describe navigation to screen readers
   */
  ariaLabel?: string;
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * HTML id for the component
   */
  id?: string;
  /**
   * Link text string
   */
  text?: string;
}

/**
 * Primary UI component for user interaction
 */
export const UtilityNav: React.FC<Props> = ({
  className,
  children,
  id,
  ariaLabel,
  ...other
}) => {
  const [idVar, setId] = useState<string>();

  useEffect(() => {
    setId(id || nanoid());
  }, []);

  const componentClassName = classnames('cn-c-utility-nav', className);

  return (
    <nav
      id={idVar}
      aria-label={ariaLabel}
      className={componentClassName}
      {...other}
    >
      <ul className="cn-c-utility-nav__list">{children}</ul>
    </nav>
  );
};
