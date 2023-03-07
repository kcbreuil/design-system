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
   * Hero image alt text
   */
  imgAlt: string;
  /**
   * Path to hero image
   */
  imgSrc: string;
  /**
   * Available _stylistic_ variations available for the component
   */
  variant?: 'reversed' | 'standard';
}

/**
 * Primary UI component for user interaction
 */
export const MediaBlock: React.FC<Props> = ({
  children,
  className,
  imgSrc,
  imgAlt,
  variant,
  ...other
}) => {
  const componentClassName = classnames('cn-c-media-block', className, {
    'cn-c-media-block--reversed': variant === 'reversed',
  });
  return (
    <div className={componentClassName} {...other}>
      <div className="cn-c-media-block__body">{children}</div>
      <div className="cn-c-media-block__media">
        <img className="cn-c-media-block__image" src={imgSrc} alt={imgAlt} />
      </div>
    </div>
  );
};
