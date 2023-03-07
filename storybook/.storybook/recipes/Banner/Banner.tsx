import React from 'react';
import classnames from 'classnames';
import './Banner.scss';

export interface Props {
	/**
	 * CSS class names that can be appended to the component.
	 */
	className?: string;
	/**
   * Child node(s) that can be nested inside component
   */
  children?: React.ReactNode;
}

/**
 * Primary UI component for user interaction
 */
export const Banner: React.FC<Props> = ({
	className,
	children,
	...other
}) => {
	const componentClassName = classnames('c-banner', className, {
	});
	return (
		<div
			className={componentClassName}
			{...other}
		>
		{children}
		</div>
	);
};
