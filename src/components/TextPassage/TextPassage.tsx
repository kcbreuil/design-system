import React, { ReactNode } from 'react';
import classnames from 'classnames';
import { LayoutLinelengthContainer } from '../LayoutLinelengthContainer/LayoutLinelengthContainer';

export interface Props {
  /**
   * Toggles capping the line length to a comfortable character count. Set to `true` by default, and setting to `false` results in a TextPassage that fills 100% of its container, resulting in longer line lengths
   */
  capLinelength?: boolean;
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Id of the component
   */
  id?: string;
  /**
   * Inverted variant for component rendered on a dark background
   */
  inverted?: boolean;
  /**
   * Size variations:
   * - **sm** yields a TextPassage with smaller typography
   * - **lg** yields a TextPassage with larger typography
   */
  size?: 'sm' | 'lg';
}

/**
 * Primary UI component for user interaction
 */
export const TextPassage: React.FC<Props> = ({
  capLinelength = true,
  className,
  id,
  inverted,
  size,
  children,
  ...other
}) => {
  const componentClassName = classnames('cn-c-text-passage', className, {
    'cn-c-text-passage--sm': size === 'sm',
    'cn-c-text-passage--lg': size === 'lg',
    'cn-c-text-passage--inverted': inverted === true,
  });

  return (
    <div className={componentClassName} {...other}>
      {capLinelength ? (
        <LayoutLinelengthContainer className="cn-c-text-passage__inner">
          {children}
        </LayoutLinelengthContainer>
      ) : (
        <div className="cn-c-text-passage__inner">{children}</div>
      )}
    </div>
  );
};
