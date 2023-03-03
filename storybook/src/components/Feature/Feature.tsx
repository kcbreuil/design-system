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
   * Alt text for feature image
   */
  imgAlt?: string;
  /**
   * Path to image file
   */
  imgSrc?: string;
  /**
   * Color theme for the component. "inverted" theme is for use on dark backgrounds
   */
  inverted?: boolean;
  /**
   * Title heading text string
   */
  title?: string;
}

/**
 * Primary UI component for user interaction
 */
export const Feature: React.FC<Props> = ({
  className,
  children,
  imgSrc,
  imgAlt,
  title,
  inverted,
  ...other
}) => {
  const componentClassName = classnames('cn-c-feature', className, {
    'cn-c-feature--inverted': inverted === true,
  });
  return (
    <div className={componentClassName} {...other}>
      <div className="cn-c-feature__body">{children}</div>
      {imgAlt && (
        <div className="cn-c-feature__media">
          <img className="cn-c-feature__img" src={imgSrc} alt={imgAlt} />
        </div>
      )}
    </div>
  );
};
