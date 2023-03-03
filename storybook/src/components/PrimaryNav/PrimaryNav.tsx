import React, { ReactNode, useEffect, useState } from 'react';
import classnames from 'classnames';
import { nanoid } from 'nanoid';

export interface Props {
  /**
   * aria-label for `nav` element to describe Breadcrumbs navigation to screen readers
   */
  ariaLabel?: string;
  /**
   * Child node(s) that can be nested inside component. `ModalHeader`, `ModalBody`, and `ModelFooter` are the only permissible children of the Modal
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
}

/**
 * Primary UI component for user interaction
 */
export const PrimaryNav: React.FC<Props> = ({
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

  const componentClassName = classnames('cn-c-primary-nav', className);

  return (
    <nav
      role="navigation"
      title="Primary navigation"
      id={idVar}
      aria-label={ariaLabel}
      className={componentClassName}
      {...other}
    >
      <ul className="cn-c-primary-nav__list">{children}</ul>
    </nav>
  );
};
