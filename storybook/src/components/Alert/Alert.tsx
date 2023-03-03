import React, { ReactNode, useState } from 'react';
import classnames from 'classnames';
import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';

export interface Props {
  /**
   * The child node(s) contains the alert message. Note: the alert message is displayed inside a TextPassage, so children can contain raw HTML
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Close button text
   * 1) Used to change the text of the icon button with various languages
   */
  closeButtonText?: string;
  /**
   * Toggles the ability to dismiss the alert via an close button in the top right of the alert
   */
  dismissible?: boolean;
  /**
   * Name of alert SVG icon. Available options are: alert, error, warning-2, success
   */
  iconName?: string;
  /**
   * The title attribute for the SVG icon in the alert
   */
  iconTitle?: string;
  /**
   * Optional heading text for the alert that appears above alert body message
   */
  title?: string;
  /**
   * Loading state passed down from higher level used to trigger loader and text change
   */
  loading?: boolean;
  /**
   * Stylistic variations for the alert type.
   * - **success** - results in a green alert
   * - **warning** - results in a yellow alert
   * - **error** - results in a red alert
   * - **info** - results in a blue alert
   */
  variant?: 'success' | 'warning' | 'error' | 'info';
}

/**
 * Primary UI component for user interaction
 */
export const Alert: React.FC<Props> = ({
  iconTitle,
  className,
  title,
  children,
  iconName,
  dismissible,
  variant,
  closeButtonText = 'Close Alert',
  ...other
}) => {
  const componentClassName = classnames('cn-c-alert', className, {
    'cn-c-alert--success': variant === 'success',
    'cn-c-alert--warning': variant === 'warning',
    'cn-c-alert--error': variant === 'error',
  });
  const [dismissed, setDismissed] = useState(false);

  function onDismiss(
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement, MouseEvent>
  ) {
    e.preventDefault();
    setDismissed(true);
  }
  return dismissed ? null : (
    <div className={componentClassName} role="alert" {...other}>
      {iconName && (
        <Icon name={iconName} title={iconTitle} className="cn-c-alert__icon" />
      )}
      {children}
      {dismissible && (
        <Button
          className="cn-c-alert__close-btn"
          variant="bare"
          hideText={true}
          text={closeButtonText}
          iconName="x"
          iconPosition="after"
          onClick={onDismiss}
        />
      )}
    </div>
  );
};
