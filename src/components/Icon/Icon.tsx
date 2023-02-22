import classnames from 'classnames';
import React, { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import svg4everybody from 'svg4everybody';
import icons from '../../icons/spritemap/spritemap.svg';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Declares whether the icon is focusable or not for accessibility
   */
  focusable?: boolean;
  /**
   * ID used so the svg can read the title of the SVG icon to the user when accessibility is needed
   */
  id?: string;
  /**
   * Name of icon to reference in icon sprite
   */
  name?: string;
  /**
   * Inverted variant for dark backgrounds
   */
  inverted?: boolean;
  /**
   * SVG title which serves as alt text for the SVG.
   */
  title?: string;
}

/**
 * Primary UI component for user interaction
 */
export const Icon: React.FC<Props> = ({
  className,
  name,
  focusable = false,
  id,
  inverted,
  title,
  ...other
}) => {
  const [idVar, setId] = useState<string>();

  useEffect(() => {
    setId(id || nanoid());
    svg4everybody(); //Required to get IE to render icon sprites
  }, []);

  const componentClassName = classnames('cn-c-icon', className, {
    'cn-c-icon--inverted': inverted === true,
  });
  return (
    <svg
      aria-hidden={!title}
      aria-labelledby={title && idVar}
      className={componentClassName}
      focusable={focusable}
      role={title && 'img'}
      {...other}
    >
      {title && <title id={idVar}>{title}</title>}
      <use xlinkHref={`${icons}#${name}`} />
    </svg>
  );
};
