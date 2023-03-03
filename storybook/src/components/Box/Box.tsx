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
   * Stylistic variations for the Box
   * - **flush** removes padding
   */
  styleModifier?: 'flush';
  /**
   * Stylistic variations for the Box
   * - **center** horizontally and vertically aligns the content
   */
  align?: 'center';
}

/**
 * Primary UI component for user interaction
 */
export const Box: React.FC<Props> = ({
  className,
  children,
  styleModifier,
  align,
  ...other
}) => {
  const componentClassName = classnames('cn-c-box', className, {
    'cn-c-box--align-center': align === 'center',
    'cn-c-box--flush': styleModifier === 'flush',
  });

  return (
    <div className={componentClassName} {...other}>
      {children}
    </div>
  );
};
