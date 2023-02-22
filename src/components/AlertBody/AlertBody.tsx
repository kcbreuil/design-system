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
}

/**
 * Primary UI component for user interaction
 */
export const AlertBody: React.FC<Props> = ({
  className,
  children,
  ...other
}) => {
  const componentClassName = classnames('cn-c-alert__body', className, {});
  return (
    <div className={componentClassName} {...other}>
      {children}
    </div>
  );
};
