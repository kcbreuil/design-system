import React from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Stylistic variations of the bar
   */
  size?: 'sm' | 'lg' | 'xl';
}

/**
 * Primary UI component for user interaction
 */
export const SkeletonBar: React.FC<Props> = ({ className, size, ...other }) => {
  const componentClassName = classnames('cn-c-skeleton-bar', className, {
    'cn-c-skeleton-bar--sm': size === 'sm',
    'cn-c-skeleton-bar--lg': size === 'lg',
    'cn-c-skeleton-bar--xl': size === 'xl',
  });

  return <div className={componentClassName} {...other}></div>;
};
