import React, { ReactNode } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Align variations for ButtonGroup
   * - **right** aligns the button group along the right side of its container
   */
  align?: 'right';
  /**
   * Weather the buttons have spacing or if they're attached/segmented
   * Defaults to false
   */
  attached?: boolean;
  /**
   * Behavioral variations for ButtonGroup.
   * - **responsive** results in a ButtonGroup that stacks on small screens, but displays side by side on larger screens
   * - **stacked** results in a ButtonGroup that stacks on all screen sizes
   */
  behavior?: 'responsive' | 'stacked';
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
}

/**
 * Primary UI component for user interaction
 */
export const ButtonGroup: React.FC<Props> = ({
  align,
  children,
  className,
  behavior,
  ...other
}) => {
  const componentClassName = classnames('cn-c-button-group', className, {
    'cn-c-button-group--responsive': behavior === 'responsive',
    'cn-c-button-group--stacked': behavior === 'stacked',
    'cn-c-button-group--align-right': align === 'right',
  });
  return (
    <div className={componentClassName} {...other}>
      {children}
    </div>
  );
};
