import React, { ReactNode, useEffect, useState } from 'react';
import classnames from 'classnames';
import { FieldNote } from '../FieldNote/FieldNote';
import { Legend } from '../Legend/Legend';
import { nanoid } from 'nanoid';

export interface Props {
  /**
   * HTML id of the helper text used to describe the component
   */
  ariaDescribedBy?: string;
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
   * Toggles the visibility of the form control legend
   */
  hideLegend?: boolean;
  /**
   * HTML id for the component
   */
  id?: string;
  /**
   * Inverted variant for dark backgrounds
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
   * Slot for node to appear directly after field legend. Typically used to include a Toolip
   */
  legendAfter?: ReactNode;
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
   * Size variations for the CheckboxField
   * - **sm** results in a visually smaller CheckboxField
   */
  size?: 'sm';
  /**
   * Stylistic variants of the CheckboxField
   * - **inline** places each CheckboxFieldItem beside one another
   */
  variant?: 'inline';
}

/**
 * Primary UI component for user interaction
 */
export const CheckboxField: React.FC<Props> = ({
  className,
  variant,
  size,
  id,
  label,
  isError,
  fieldNote,
  disabled,
  required,
  ariaDescribedBy,
  hideLegend,
  legendAfter,
  children,
  optionalLabel,
  requiredLabel,
  inverted,
  ...other
}) => {
  const [ariaDescribedByVar, setAriaDescribedBy] = useState<string>();

  useEffect(() => {
    if (fieldNote) {
      setAriaDescribedBy(ariaDescribedBy || nanoid());
    }
  }, []);

  const componentClassName = classnames('cn-c-checkbox-field', className, {
    'cn-c-checkbox-field--inline': variant === 'inline',
    'cn-c-checkbox-field--sm': size === 'sm',
    'cn-c-checkbox-field--inverted': inverted === true,
    'cn-is-error': isError,
    'cn-is-disabled': disabled,
  });
  return (
    <fieldset className={componentClassName} id={id} {...other}>
      <Legend
        className="cn-c-checkbox-field__label"
        hideLegend={hideLegend}
        text={label}
        legendAfter={legendAfter}
        required={required}
        optionalLabel={optionalLabel}
        requiredLabel={requiredLabel}
        aria-describedby={fieldNote && ariaDescribedByVar}
      />

      <div className="cn-c-checkbox-field__body">
        <ul className="cn-c-checkbox-field__list">{children}</ul>
      </div>
      {fieldNote && (
        <FieldNote
          className="cn-c-checkbox-field__note"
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
