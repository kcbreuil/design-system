import React, { ReactNode } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Child node(s) that can be nested inside component
   */
  children: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Size variant:
   * - **sm** yields a TextList with smaller typography
   */
  size?: 'sm';
  /**
   * The tagName name for the list element, defaults to use ul
   */
  tagName?: string;
  /**
   * Theme variant:
   * - **inverted** yields a TextList with lighter typography for darker backgrounds
   */
  inverted?: boolean;
  /**
   * Style variant:
   * - **inline** yields a TextList that places items side by side
   */
  variant?: 'inline';
}

/**
 * Primary UI component for user interaction
 */
export const TextList: React.FC<Props> = ({
  children,
  className,
  size,
  tagName,
  inverted,
  variant,
  ...other
}) => {
  const componentClassName = classnames('cn-c-text-list', className, {
    'cn-c-text-list--sm': size === 'sm',
    'cn-c-text-list--inline': variant === 'inline',
    'cn-c-text-list--inverted': inverted === true,
    'cn-c-text-list--ol': tagName === 'ol',
  });
  if (tagName === 'ol') {
    return (
      <ol className={componentClassName} {...other}>
        {children}
      </ol>
    );
  } else {
    return (
      <ul className={componentClassName} {...other}>
        {children}
      </ul>
    );
  }
};
