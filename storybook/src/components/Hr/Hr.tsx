import React from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Stylistic variations:
   * - **brand** yields a branded horizontal rule
   */
  variant?: 'brand';

  /**
   * Size variations:
   * - **lg** yields a thicker horizontal rule
   */
  size?: 'lg';
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
}

/**
 * Primary UI component for user interaction
 */
export const Hr: React.FC<Props> = ({ className, size, variant, ...other }) => {
  const componentClassName = classnames('cn-c-hr', className, {
    'cn-c-hr--lg': size === 'lg',
    'cn-c-hr--brand': variant === 'brand',
  });

  return <hr className={componentClassName} {...other} />;
};
