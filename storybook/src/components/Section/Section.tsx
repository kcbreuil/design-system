import React, { ReactNode } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * Align variations:
   * - **center** yields a center-aligned section header
   */
  align?: 'center';
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Description text string that appears below the section title
   */
  description?: string;
  /**
   * Section heading text string
   */
  title?: string;
}

/**
 * Primary UI component for user interaction
 */
export const Section: React.FC<Props> = ({
  className,
  title,
  description,
  children,
  align,
  ...other
}) => {
  const componentClassName = classnames('cn-c-section', className, {
    'cn-c-section--center': align === 'center',
  });

  return (
    <section className={componentClassName} {...other}>
      <div className="cn-c-section__inner">
        <header className="cn-c-section__header">
          <h2 className="cn-c-section__title">{title}</h2>
          {description && (
            <p className="cn-c-section__description">{description}</p>
          )}
        </header>
        <div className="cn-c-section__body">{children}</div>
      </div>
    </section>
  );
};
