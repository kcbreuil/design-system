import React, { ReactNode } from 'react';
import classnames from 'classnames';
import { Icon } from '../Icon/Icon';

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
   * Name of the fieldnote icon
   */
  iconName?: string;
  /**
   * HTML id for the component
   */
  id?: string;
  /**
   * Error state of the form field
   */
  isError?: boolean;
  /**
   * Inverted variation for dark backgrounds
   */
  inverted?: boolean;
}

/**
 * Primary UI component for user interaction
 */
export const FieldNote: React.FC<Props> = ({
  className,
  id,
  iconName,
  isError,
  inverted,
  children,
  ...other
}) => {
  const componentClassName = classnames('cn-c-field-note', className, {
    'cn-c-field-note--inverted': inverted === true,
    'cn-is-error': isError,
  });
  return (
    <div
      className={componentClassName}
      aria-live="assertive"
      id={id}
      {...other}
    >
      {isError && (
        <Icon
          className="cn-c-field-note__icon"
          title="error"
          name={isError && 'x-circle'}
        />
      )}
      {children}
    </div>
  );
};
