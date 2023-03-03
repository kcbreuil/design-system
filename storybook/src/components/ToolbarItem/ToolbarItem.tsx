import React, { ReactNode } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Align variations:
   * - **center** yields a ToolbarItem that appears centered within the Toolbar container
   * - **right** yields a ToolbarItem that appears right-aligned within the Toolbar container
   */
  align?: 'center' | 'right';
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
export const ToolbarItem: React.FC<Props> = ({
  align,
  className,
  children,
  ...other
}) => {
  const componentClassName = classnames('cn-c-toolbar__item', className, {
    'cn-c-toolbar__item--align-center': align === 'center',
    'cn-c-toolbar__item--align-right': align === 'right',
  });
  return (
    <div className={componentClassName} {...other}>
      {children}
    </div>
  );
};
