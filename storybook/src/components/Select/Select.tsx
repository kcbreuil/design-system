import React, { ChangeEventHandler } from 'react';
import classnames from 'classnames';

export interface Props {
  /**
   * HTML id of the helper text used to describe the component
   */
  ariaDescribedBy?: string;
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
   * The array of items to be passed into the select menu. The array must take on the specified shape
   */
  items?: SelectOptions;
  /**
   * Toggle multiple select option
   */
  multiple?: boolean;
  /**
   * Function that fires when field value has changed
   */
  onChange?: ChangeEventHandler;
  /**
   * Option group label for select menus with option groups
   */
  optGroupLabel?: string;
  /**
   * Turns on read only status for select
   */
  readOnly?: boolean;
  /**
   * Indicates that field is required for form to be successfully submitted
   */
  required?: boolean;
  /**
   * The HTML value attribute of the select menu
   */
  value?: string;
}

interface Item {
  label: string;
  value: string | number | Item[];
  disabled?: boolean;
}

export type SelectOptions = Item[];

/**
 * Primary UI component for user interaction
 */
export const Select = React.forwardRef<HTMLSelectElement, Props>(
  (
    {
      className,
      id,
      multiple,
      disabled,
      value,
      onChange,
      ariaDescribedBy,
      items = [],
      readOnly,
      required,
      ...other
    },
    ref
  ) => {
    const componentClassName = classnames('cn-c-select', className, {});
    return (
      <select
        ref={ref}
        className={componentClassName}
        id={id}
        multiple={multiple}
        disabled={disabled}
        read-only={readOnly}
        required={required}
        value={value}
        aria-describedby={ariaDescribedBy}
        onChange={onChange}
        {...other}
      >
        {items.map((item, index) =>
          Array.isArray(item.value) ? (
            <optgroup key={`option-${index}`} label={item.label}>
              {item.value.map((optGroupItem: Item, index) => (
                <option
                  key={`option-group-${index}`}
                  value={
                    Array.isArray(optGroupItem.value)
                      ? undefined
                      : optGroupItem.value
                  }
                  disabled={optGroupItem.disabled}
                >
                  {optGroupItem.label}
                </option>
              ))}
            </optgroup>
          ) : (
            <option
              key={`option-${index}`}
              value={!Array.isArray(item.value) ? item.value : undefined}
              disabled={item.disabled}
            >
              {item.label}
            </option>
          )
        )}
      </select>
    );
  }
);
