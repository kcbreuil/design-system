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
export const TableBody: React.FC<Props> = ({
  children,
  className,
  ...other
}) => {
  const componentClassName = classnames('cn-c-table__body', className, {});

  return (
    <tbody className={componentClassName} {...other}>
      {children}
    </tbody>
  );
};
