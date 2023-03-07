import React, { ReactNode } from 'react';
import classnames from 'classnames';
import { LayoutContainer } from '../LayoutContainer/LayoutContainer';

export interface Props {
  /**
   * Child node(s) that can be nested inside component. The Hero child nodes will appear below the hero title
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
   * Hero heading title text
   */
  title?: string;
}

/**
 * Primary UI component for user interaction
 */
export const Hero: React.FC<Props> = ({
  children,
  className,
  imgAlt,
  imgSrc,
  title,
  ...other
}) => {
  const componentClassName = classnames('cn-c-hero', className, {});
  return (
    <div className={componentClassName} {...other}>
      <img className="cn-c-hero__img" src={imgSrc} alt={imgAlt} />
      <div className="cn-c-hero__inner">
        <LayoutContainer className="cn-c-hero__layout-container" variant='narrow'>
          <div className="cn-c-hero__body">{children}</div>
        </LayoutContainer>
      </div>
    </div>
  );
};
