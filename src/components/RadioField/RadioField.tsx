import { nanoid } from 'nanoid';
import classnames from 'classnames';
import React, {
  ChangeEventHandler,
  ReactNode,
  useState,
  useEffect,
} from 'react';
import { allByType } from 'react-children-by-type';
import { FieldNote } from '../FieldNote/FieldNote';
import { Legend } from '../Legend/Legend';
import {
  RadioFieldItem,
  RadioFieldItemProps,
} from '../RadioFieldItem/RadioFieldItem';

export type RadioFieldChangeHandler = (
  index: number,
  e?: React.ChangeEvent<HTMLInputElement>
) => void;

export interface RadioFieldProps {
  /**
   * HTML id of the helper text used to describe the component
   */
  ariaDescribedBy?: string;
  /**
   * Property that checks the radio when true and unchecks it when false
   */
  checked?: boolean;
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Disables the field and prevents editing the contents
   */
  disabled?: boolean;
  /**
   * FieldNote
   * Used as helper text or error message
   */
  fieldNote?: string | ReactNode;
  /**
   * Toggles the visibility of the legend
   */
  hideLegend?: boolean;
  /**
   * HTML id for the component
   */
  id?: string;
  /**
   * Inverted variation for dark backgrounds
   */
  inverted?: boolean;
  /**
   * Error state of the form field
   */
  isError?: boolean;
  /**
   * HTML label text
   */
  label?: string;
  /**
   * Slot for ReactNode to appear directly after field legend. Typically used to include a Toolip
   */
  legendAfter?: ReactNode;
  /**
   * Calls back with the active index
   */
  onChange?: RadioFieldChangeHandler;
  /**
   * String for the optional label. By default it is '(optional)'
   */
  optionalLabel?: string;
  /**
   * Indicates that field is required for form to be successfully submitted
   */
  required?: boolean;
  /**
   * String for the required label to add additional information if needed.
   */
  requiredLabel?: string;
  /**
   * Size variations:
   * - **sm** yields a smaller radio button and text
   */
  size?: 'sm';
  /**
   * Stylistic variations:
   * - **inline** places each RadioFieldItem beside one another
   */
  variant?: 'inline';
}

/**
 * Primary UI component for user interaction
 */
export const RadioField: React.FC<RadioFieldProps> = ({
  className,
  children,
  variant,
  size,
  id,
  label,
  isError,
  fieldNote,
  disabled,
  inverted,
  required,
  checked,
  ariaDescribedBy,
  hideLegend,
  legendAfter,
  optionalLabel,
  requiredLabel,
  onChange,
  ...other
}) => {
  /**
   * Set children to only allow radio field items
   */
  function radioItems() {
    return allByType(children, RadioFieldItem);
  }

  /**
   * Initialize radio field items active item
   */
  const [checkedIndex, setCheckedIndex] = useState(
    radioItems().reduce(
      (acc, item, i) => (acc === null && item.checked ? i : acc),
      null
    )
  );

  /**
   * If the fieldNote is defined, add aria described by for accessibility
   */
  const [ariaDescribedByVar, setAriaDescribedBy] = useState<string>();

  /**
   * Checked function for radio field items
   * 1) If onChange function passed from outside, run this when radio field item is checked
   * 2) Set the checked index value to the index of the radio field item selected
   */
  const onChecked: RadioFieldChangeHandler = (index, e) => {
    if (onChange) {
      /* 1 */
      onChange(index, e);
    }
    setCheckedIndex(index); /* 2 */
  };

  useEffect(() => {
    if (fieldNote) {
      setAriaDescribedBy(ariaDescribedBy || nanoid());
    }
  }, [fieldNote, ariaDescribedBy]);

  const childrenWithProps = React.Children.map(radioItems(), (child, index) => {
    // Checking isValidElement is the safe way and avoids a typescript
    // error too.
    if (React.isValidElement(child)) {
      const c = child as React.ReactElement<
        React.PropsWithChildren<RadioFieldItemProps>
      >;
      return React.cloneElement(c, {
        checked: checkedIndex === index,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
          onChecked(index, e);
        },
      });
    }
    return child;
  });

  const componentClassName = classnames('cn-c-radio-field', className, {
    'cn-c-radio-field--inline': variant === 'inline',
    'cn-c-radio-field--sm': size === 'sm',
    'cn-c-radio-field--inverted': inverted === true,
    'cn-is-error': isError,
    'cn-is-disabled': disabled,
  });
  return (
    <fieldset className={componentClassName} id={id} {...other}>
      <Legend
        className="cn-c-radio-field__label"
        hideLegend={hideLegend}
        text={label}
        required={required}
        optionalLabel={optionalLabel}
        requiredLabel={requiredLabel}
        aria-describedby={fieldNote && ariaDescribedByVar}
      />

      <div className="cn-c-radio-field__body">
        <ul className="cn-c-radio-field__list">{childrenWithProps}</ul>
      </div>
      {fieldNote && (
        <FieldNote
          className="cn-c-radio-field__note"
          id={ariaDescribedByVar}
          inverted={inverted}
          isError={isError}
        >
          {fieldNote}
        </FieldNote>
      )}
    </fieldset>
  );
};
