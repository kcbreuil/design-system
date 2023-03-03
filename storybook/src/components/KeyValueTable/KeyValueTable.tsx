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
   * Toggles component that fills the full width of its container
   */
  fullWidth?: boolean;
  /**
   * Available _stylistic_ variations available for the component
   */
  variant?: 'lined';
}

/**
 * Primary UI component for user interaction
 */
export const KeyValueTable: React.FC<Props> = ({
  children,
  className,
  variant,
  fullWidth,
  ...other
}) => {
  const componentClassName = classnames('cn-c-key-value-table', className, {
    'cn-c-key-value-table--lined': variant === 'lined',
    'cn-c-key-value-table--full-width': fullWidth === true,
  });
  return (
    <table className={componentClassName} {...other}>
      <tbody className="cn-c-key-value-table__body">{children}</tbody>
    </table>
  );
};
