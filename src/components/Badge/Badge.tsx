import React from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Badge label text
   */
  text?: string;
  /**
   * Stylistic variations of the badge
   * - **warning** results in a badge with warning state
   * - **error** results in a badge with error state
   * - **success** results in a badge with success state
   * - **plum** results in a badge with plum state
   * - **teal** results in a badge with teal state
   * - **dark-gray** results in a sparkline text bubble with normal results
   */
  variant?: 'warning' | 'error' | 'success';
}

/**
 * Primary UI component for user interaction
 */
export const Badge: React.FC<Props> = ({
  className,
  text,
  variant,
  ...other
}) => {
  const componentClassName = classnames('cn-c-badge', className, {
    'cn-c-badge--success': variant === 'success',
    'cn-c-badge--warning': variant === 'warning',
    'cn-c-badge--error': variant === 'error',
  });
  return (
    <div className={componentClassName} {...other}>
      <span className="cn-c-badge__text">{text}</span>
    </div>
  );
};
