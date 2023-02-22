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
   * Inverted variant
   * 1) Used for dark backgrounds
   */
  inverted?: boolean;
}

/**
 * Primary UI component for user interaction
 */
export const Accordion: React.FC<Props> = ({
  children,
  className,
  inverted,
  ...other
}) => {
  const componentClassName = classnames('cn-c-accordion', className, {
    'cn-c-accordion--inverted': inverted === true,
  });
  return (
    <dl className={componentClassName} {...other}>
      {children}
    </dl>
  );
};
