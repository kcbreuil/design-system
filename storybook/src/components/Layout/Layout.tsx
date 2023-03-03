import React, { ReactNode } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Child node(s) that can be nested inside component
   */
  children: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Stylistic variations:
   * - **reversed** switches the order of the sidebar and main content
   */
  variant?: 'right-sidebar';
}

/**
 * Primary UI component for user interaction
 */
export const Layout: React.FC<Props> = ({
  children,
  className,
  variant,
  ...other
}) => {
  const componentClassName = classnames('cn-c-layout', className, {
    'cn-c-layout--right-sidebar': variant === 'right-sidebar',
  });
  return (
    <div className={componentClassName} {...other}>
      {children}
    </div>
  );
};
