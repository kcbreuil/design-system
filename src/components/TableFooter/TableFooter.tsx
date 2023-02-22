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
export const TableFooter: React.FC<Props> = ({
  children,
  className,
  ...other
}) => {
  const componentClassName = classnames('cn-c-table__footer', className, {});
  return (
    <tfoot className={componentClassName} {...other}>
      {children}
    </tfoot>
  );
};
