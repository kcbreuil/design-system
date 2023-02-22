import React, { useRef, useEffect, ChangeEventHandler } from 'react';
import classnames from 'classnames';
import { ENTER_KEYCODE } from '../../util/keycodes';

export interface Props {
  /**
   * HTML id of the helper text used to describe the component
   */
  ariaDescribedBy?: string;
  /**
   * Toggles whether or not the checkbox is checked or unchecked
   */
  checked?: boolean;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Disables the field and prevents editing the contents
   */
  disabled?: boolean;
  /**
   * HTML id for the component
   */
  id?: string;
  /**
   * Indeterminate prop that turns the checkbox indeterminate state on
   */
  indeterminate?: boolean;
  /**
   * Inverted variation for dark backgrounds
   */
  inverted?: boolean;
  /**
   * HTML name attribute for the checkbox
   */
  name?: string;
  /**
   * Function that fires when field value has changed
   */
  onChange?: (checked: boolean) => void;
  /**
   * Toggles the form control's interactivity. When `readOnly` is set to `true`, the form control is not interactive
   */
  readOnly?: boolean;
  /**
   * A string representing the value of the checkbox
   */
  value?: string;
}

/**
 * Primary UI component for user interaction
 */
export const Checkbox: React.FC<Props> = ({
  ariaDescribedBy,
  id,
  name,
  value,
  className,
  inverted,
  indeterminate = false,
  checked = false,
  disabled,
  readOnly,
  onChange,
  ...other
}) => {
  const checkboxRef = useRef() as React.MutableRefObject<HTMLInputElement>;
  /**
   * On Keydown
   */
  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    /**
     * If enter key is pressed, trigger on change event
     */
    if (onChange && e.code === ENTER_KEYCODE) {
      onChange(checked);
    }
  }

  useEffect(() => {
    checkboxRef.current.indeterminate = indeterminate;
  });

  const componentClassName = classnames('cn-c-checkbox', className, {
    'cn-c-checkbox--inverted': inverted === true,
  });

  return (
    <div className={componentClassName} {...other}>
      <input
        id={id}
        ref={checkboxRef}
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        className="cn-c-checkbox__input"
        disabled={disabled}
        readOnly={readOnly}
        onChange={onChange ? e => onChange(e.target.checked) : undefined}
        aria-describedby={ariaDescribedBy}
        onKeyDown={e => onKeyDown(e)}
      />
      <span className="cn-c-checkbox__custom-check" />
    </div>
  );
};
