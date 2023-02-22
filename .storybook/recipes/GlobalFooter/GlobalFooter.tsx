import React from 'react';
import classnames from 'classnames';
import './GlobalFooter.scss';
import { Footer } from '../../../src/components/Footer/Footer';
import { FooterNav } from '../../../src/components/FooterNav/FooterNav';
import { FooterNavItem } from '../../../src/components/FooterNavItem/FooterNavItem';
import { TextPassage } from '../../../src/components/TextPassage/TextPassage';

export interface Props {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
}

/**
 * Primary UI component for user interaction
 */
export const GlobalFooter: React.FC<Props> = ({ className, ...other }) => {
  const componentClassName = classnames('c-global-footer', className, {});
  return (
    <Footer className={componentClassName} {...other}>
      <FooterNav>
        <FooterNavItem text="Footer Nav Item 1" href="#" />
        <FooterNavItem text="Footer Nav Item 2" href="#" />
        <FooterNavItem text="Footer Nav Item 3" href="#" />
        <FooterNavItem text="Footer Nav Item 4" href="#" />
      </FooterNav>
      <TextPassage size="sm">
        &copy; 2022 - Company Name All Rights Reserved
      </TextPassage>
    </Footer>
  );
};
