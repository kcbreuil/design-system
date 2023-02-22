import React, { useState } from 'react';
import classnames from 'classnames';
import { Icon } from '../Icon/Icon';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Toggles whether or not a tag is dismissible (rendered with an x button)
   */
  dismissible?: boolean;
  /**
   * Click handler function that a user can pass in when a tag is clicked
   */
  onClick?: Function;
  /**
   * Text string of the tag
   */
  text: string;
}

/**
 * Primary UI component for user interaction
 */
export const TagsItem: React.FC<Props> = ({
  className,
  dismissible,
  onClick,
  text,
  ...other
}) => {
  const [isDismissed, setIsDismissed] = useState(false);

  function handleOnClick(e) {
    console.log('Hello');
    e.preventDefault();
    if (dismissible === true) {
      setIsDismissed(true);
    }
    if (onClick) {
      onClick(e);
    }
  }

  const componentClassName = classnames('cn-c-tags__item', className, {});
  return (
    isDismissed !== true && (
      <li className={componentClassName} {...other}>
        <button className="cn-c-tags__tag" onClick={e => handleOnClick(e)}>
          <span className="cn-c-tags__text">{text}</span>
          {dismissible && (
            <Icon className="cn-c-tags__icon" name="x" title="Close" />
          )}
        </button>
      </li>
    )
  );
};
