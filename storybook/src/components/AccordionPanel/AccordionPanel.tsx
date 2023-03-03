import React, {
  useEffect,
  useState,
  useRef,
  MutableRefObject,
  ReactNode,
} from 'react';
import classnames from 'classnames';
import { nanoid } from 'nanoid';
import { Icon } from '../Icon/Icon';

export interface Props {
  /**
   * Thinks the aria-control attribute in the accordion panel header to the id in the accordion panel body
   */
  ariaControls?: string;
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * Accordion panel header slot for elements like heading
   */
  header?: ReactNode;
  /**
   * HTML id for aria-labelledby, which associates panel contents with the accordion title
   */
  ariaLabelledBy?: string;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * is Active
   * 1) Panel is open when set to true. Close when set to false
   */

  isActive?: boolean;
  /**
   * Height property
   */

  height?: string;
}

/**
 * Primary UI component for user interaction
 */
export const AccordionPanel: React.FC<Props> = ({
  children,
  className,
  header,
  ariaLabelledBy,
  isActive,
  height,
  ariaControls,
  ...other
}) => {
  const panelRef = useRef() as MutableRefObject<HTMLDivElement>;
  const [heightVar, setHeight] = useState('0');
  const [isActiveVar, setIsActive] = useState(isActive ? true : false);
  const [ariaControlsVar, setAriaControls] = useState<string>();
  const [ariaLabelledByVar, setAriaLabelledBy] = useState<string>();

  useEffect(() => {
    setAriaControls(ariaControls || nanoid());
    setAriaLabelledBy(ariaLabelledBy || nanoid());
    setPanelHeight();
    window.addEventListener('resize', setPanelHeight); /* 2 */
    return () => {
      window.removeEventListener('resize', setPanelHeight); /* 3 */
    };
  }, [isActiveVar, ariaLabelledBy]);

  /**
   * Set panel height
   * 1) If isActive is true, set the height to panel body inner height
   * 2) If isActive is false, set the height to 0
   */
  function setPanelHeight() {
    if (isActiveVar === true) {
      setHeight(
        panelRef.current.querySelector('.cn-c-accordion-panel__body-inner')
          ?.scrollHeight + 'px'
      ); /* 1 */
    } else if (isActiveVar === false) {
      setHeight('0'); /* 2 */
    }
  }

  /**
   * Toggle accordion panel
   */
  function togglePanel() {
    if (isActiveVar === true) {
      setIsActive(false);
      setPanelHeight();
    } else {
      setIsActive(true);
      setPanelHeight();
    }
  }

  const componentClassName = classnames('cn-c-accordion-panel', className, {
    'cn-is-active': isActiveVar === true,
  });
  return (
    <div className={componentClassName} {...other} ref={panelRef}>
      <dt className="cn-c-accordion-panel__header">
        <button
          className="cn-c-accordion-panel__button"
          aria-expanded={isActive ? true : false}
          id={ariaLabelledByVar}
          aria-controls={ariaControlsVar}
          onClick={togglePanel}
        >
          {header}
          <Icon
            className="cn-c-accordion-panel__icon"
            name="chevron-down"
          ></Icon>
        </button>
      </dt>
      <dd
        className="cn-c-accordion-panel__body"
        aria-labelledby={ariaLabelledByVar}
        id={ariaControlsVar}
        style={{ height: heightVar }}
      >
        <div className="cn-c-accordion-panel__body-inner">{children}</div>
      </dd>
    </div>
  );
};
