import classnames from 'classnames';
import { nanoid } from 'nanoid';
import React, { ReactNode, useRef, useState } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';

export interface Props {
  /**
   * HTML id of the helper text used to describe the component
   */
  ariaDescribedBy?: string;
  /**
   * Property that checks the checkbox when true and unchecks it when false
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
   * HTML label text
   */
  label?: ReactNode;
  /**
   * Toggles the visibility of the label. If hidden, the label text will still be accessible to assistive technologies
   */
  hideLabel?: boolean;
  /**
   * HTML name attribute for the checkbox
   */
  name?: string | undefined;
  /**
   * Function passed down from higher level component
   */
  onChange?: Function;
  /**
   * HTML value attribute for the checkbox
   */
  value?: string;
  /**
   * Boolean that determines whether the cb has Indeterminate states.
   */
  indeterminate?: boolean;
  /**
   * Toggles the form control's interactivity. When `readOnly` is set to `true`, the form control is not interactive
   */
  readOnly?: boolean;
}

/**
 * Primary UI component for user interaction
 */
export const InlineCheckbox: React.FC<Props> = ({
  className,
  checked,
  id,
  indeterminate = false,
  name = '',
  label,
  ariaDescribedBy,
  disabled,
  readOnly,
  onChange,
  value = '',
  hideLabel,
  ...other
}) => {
  const ref = useRef<HTMLLabelElement | null>(null);

  const [checkedState, setCheckedState] = useState(checked ? checked : false);
  const [indeterminateState, setIndeterminateState] = useState(
    indeterminate ? indeterminate : false
  );
  const [idVar, setId] = useState<string>();

  /**
   * Use effect
   * 1) Set prevChecked to previous checked prop
   * 2) If prevChecked is defined and previous checked prop is not equal
   * to current checked prop, toggle state
   */

  React.useEffect(() => {
    if (checkedState) {
      setIndeterminateState(false);
    } else {
      setIndeterminateState(indeterminate);
    }
    setId(id || nanoid());
  }, [id, checked, checkedState, indeterminate]);

  function handleOnChange(checked: boolean) {
    if (onChange) {
      onChange(checked);
    }
    setCheckedState(!checkedState);

    if (indeterminateState) {
      setIndeterminateState(false);
      setCheckedState(false);
    }
  }

  const componentClassName = classnames('cn-c-inline-checkbox', className, {
    'cn-c-inline-checkbox--hide-label': hideLabel,
  });

  return (
    <label className={componentClassName} htmlFor={idVar} ref={ref} {...other}>
      <Checkbox
        className="cn-c-inline-checkbox__control"
        id={idVar}
        disabled={disabled}
        ariaDescribedBy={ariaDescribedBy}
        readOnly={readOnly}
        name={name}
        indeterminate={indeterminateState}
        checked={checkedState}
        value={value}
        onChange={checked => handleOnChange(checked)}
      />
      <div
        className={
          hideLabel
            ? 'cn-c-inline-checkbox__text cn-u-is-vishidden'
            : 'cn-c-inline-checkbox__text'
        }
      >
        {label}
      </div>
    </label>
  );
};
