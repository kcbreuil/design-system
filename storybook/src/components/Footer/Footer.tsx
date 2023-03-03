import React, { ReactNode } from 'react';
import classnames from 'classnames';
import { LayoutContainer } from '../LayoutContainer/LayoutContainer';

export interface Props {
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
export const Footer: React.FC<Props> = ({ children, className, ...other }) => {
  const componentClassName = classnames('cn-c-footer', className, {});
  return (
    <footer role="contentinfo" className={componentClassName} {...other}>
      <LayoutContainer className="cn-c-footer__inner">
        {children}
      </LayoutContainer>
    </footer>
  );
};
