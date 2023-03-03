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
   * Term of the definition list item
   */
  title?: string;
}

/**
 * Primary UI component for user interaction
 */
export const DefinitionListItem: React.FC<Props> = ({
  className,
  children,
  title,
  ...other
}) => {
  const componentClassName = classnames(
    'cn-c-definition-list-item',
    className,
    {}
  );
  return (
    <div className={componentClassName} {...other}>
      <dt className="cn-c-definition-list-item__term">{title}</dt>
      <dd className="cn-c-definition-list-item__description">{children}</dd>
    </div>
  );
};
