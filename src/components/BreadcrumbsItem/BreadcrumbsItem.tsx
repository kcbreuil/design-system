import React from 'react';
import classnames from 'classnames';
import { Icon } from '../Icon/Icon';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * URL for the breadcrumbs item
   */
  href?: string;
  /**
   * Breadcrumbs item text
   */
  text?: string;
}

/**
 * Primary UI component for user interaction
 */
export const BreadcrumbsItem: React.FC<Props> = ({
  className,
  text,
  href,
  ...other
}) => {
  const componentClassName = classnames(
    'cn-c-breadcrumbs__item',
    className,
    {}
  );
  return (
    <li className={componentClassName} {...other}>
      <a className="cn-c-breadcrumbs__link" href={href}>
        {text}
      </a>
      <Icon
        className="cn-c-breadcrumbs__icon"
        name="chevron-right"
        aria-hidden={true}
        focusable={false}
      />
    </li>
  );
};
