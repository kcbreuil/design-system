import React, { ReactNode } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Card rendered on a dark backgorund
   */
  inverted?: boolean;
}

/**
 * Primary UI component for user interaction
 */
export const Card: React.FC<Props> = ({
  className,
  children,
  inverted,
  ...other
}) => {
  const componentClassName = classnames('cn-c-card', className, {
    'cn-c-card--inverted': inverted,
  });
  return (
    <div className={componentClassName} {...other}>
      {children}
    </div>
  );
};
