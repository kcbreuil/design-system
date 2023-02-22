import React from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * URL for the footer nav item
   */
  href?: string;
  /**
   * Footer nav item text
   */
  text?: string;
}

/**
 * Primary UI component for user interaction
 */
export const FooterNavItem: React.FC<Props> = ({
  className,
  href,
  text,
  ...other
}) => {
  const componentClassName = classnames('cn-c-footer-nav__item', className, {});
  return (
    <li className={componentClassName} {...other}>
      <a className="cn-c-footer-nav__link" href={href}>
        {text}
      </a>
    </li>
  );
};
