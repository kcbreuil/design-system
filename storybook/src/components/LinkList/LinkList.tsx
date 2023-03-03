import React, { ReactNode } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Behavioral variant
   * - **responsive** renders a horizontal wrapping link list that converts to a stacked link list on large screens
   * - **horizontal** renders a horizontal wrapping link list on all screens
   */
  behavior?: 'responsive' | 'horizontal';
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Color theme for the component. "inverted" theme is for use on dark backgrounds
   */
  inverted?: boolean;
  /**
   * Size variants:
   * - **sm** yields a link list with smaller typography
   */
  size?: 'sm';
  /**
   * Stylistic variations:
   * - **lined** yields a link list with lines separating each link
   */
  variant?: 'lined';
}

/**
 * Primary UI component for user interaction
 */
export const LinkList: React.FC<Props> = ({
  behavior,
  children,
  className,
  inverted,
  size,
  variant,
  ...other
}) => {
  const componentClassName = classnames('cn-c-link-list', className, {
    'cn-c-link-list--sm': size === 'sm',
    'cn-c-link-list--inverted': inverted === true,
    'cn-c-link-list--lined': variant === 'lined',
    'cn-c-link-list--responsive': behavior === 'responsive',
    'cn-c-link-list--horizontal': behavior === 'horizontal',
  });
  return (
    <ul className={componentClassName} {...other}>
      {children}
    </ul>
  );
};
