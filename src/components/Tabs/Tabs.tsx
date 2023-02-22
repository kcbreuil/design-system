import { nanoid } from 'nanoid';
import classnames from 'classnames';
import React, { ReactNode, useRef, useState, useEffect } from 'react';
import { allByType } from 'react-children-by-type';
import {
  L_ARROW_KEYCODE,
  U_ARROW_KEYCODE,
  R_ARROW_KEYCODE,
  D_ARROW_KEYCODE,
} from '../../util/keycodes';
import { Tab } from '../Tab/Tab';

export interface Props {
  /**
   * The aria-labelledby attribute creates a relationship between the tab list and the tab panels
   */
  ariaLabelledBy?: string;
  /**
   * Calls back with the active index
   */
  onChange?: (index: number) => void;
  /**
   * Child node(s) that can be nested inside component
   */
  children?: React.ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * HTML id for the component
   */
  id?: string;
  /**
   * Passed down to initially set the activeIndex state
   */
  activeIndex: number;
  /**
   * Tabs rendered on a dark backgorund
   */
  inverted?: boolean;
}

/**
 * Primary UI component for user interaction
 */
export const Tabs = ({
  className,
  children,
  activeIndex,
  inverted,
  onChange,
  ...other
}: Props) => {
  /**
   * Initialize states, constants, and refs
   */
  const ref = React.useRef();
  const [activeIndexState, setActiveIndexState] = React.useState(
    activeIndex ? activeIndex : 0
  );
  const tabRefs = tabs().map(() => React.createRef<HTMLAnchorElement>());

  // we can't use the hook in an iterator like this, so generate the base and increment if needed
  const [idVar, setId] = React.useState<string[]>([]);
  const [ariaLabelledByVar, setAriaLabelledBy] = React.useState<string[]>([]);

  /**
   * Set the only children components allowed within <Tabs> to be Tab types
   */
  function tabs() {
    return allByType(children, Tab);
  }

  /**
   * Check for previous props/states
   */
  function usePrevious<T>(
    activeIndex: T
  ): React.MutableRefObject<T | undefined>['current'] {
    const ref = React.useRef<T>();
    React.useEffect(() => {
      ref.current = activeIndex;
    }, [activeIndex]);
    return ref.current;
  }

  /**
   * Use effect
   * 1) Set prevActiveIndex to previous value prop
   * 2) If prevActiveIndex is defined and previous value prop is not equal
   * to current value prop, toggle state
   */
  const prevActiveIndex = usePrevious(activeIndex); /* 1 */
  React.useEffect(() => {
    if (
      (prevActiveIndex !== undefined || null) &&
      prevActiveIndex !== activeIndex
    ) {
      setActiveIndexState(activeIndex);
      const el = tabRefs[activeIndex].current;
      if (el) {
        el.focus();
      }
    }
  }, [prevActiveIndex, activeIndex, tabRefs]);

  /**
   * Autogenerate ids on tabs if not defined
   */
  React.useEffect(() => {
    setId(tabs().map(tab => (tab.props.id ? tab.props.id : nanoid())));
    setAriaLabelledBy(
      tabs().map(tab =>
        tab.props.ariaLabelledBy ? tab.props.ariaLabelledBy : nanoid()
      )
    );
  }, []);

  /**
   * On open
   * 1) On click of a tab, set activeIndexState to index of tab being clicked\
   * 2) If function is passed into onChange prop, run that on click
   */
  function onOpen(index: number) {
    setActiveIndexState(index); /* 1 */

    if (onChange) {
      /* 2 */
      onChange(index);
    }
  }

  /**
   * On KeyDown
   * 1) Find active tab. If there isn't one, do nothing on Keydown
   * 2) Set active tab, next tab, and previous tab.
   * 3) If right or down arrow key keyed, focus on next tab.
   * 4) If left or up arrow key keyed, focus on the previous tab.
   */
  function onKeyDown(e: React.KeyboardEvent) {
    let activeTab = null;

    tabRefs.map((item: any) => {
      console.log(item);
      if (item.current === document.activeElement) {
        activeTab = item;
      }
      return item;
    });

    if (!activeTab) return;

    const index = tabRefs.indexOf(activeTab); /* 2 */
    const next = index === tabRefs.length - 1 ? 0 : index + 1; /* 2 */
    const prev = index === 0 ? tabRefs.length - 1 : index - 1; /* 2 */

    if ([R_ARROW_KEYCODE, D_ARROW_KEYCODE].includes(e.code)) {
      /* 3 */
      const el = tabRefs[next].current;
      if (el) {
        el.focus();
      }
    } else if ([L_ARROW_KEYCODE, U_ARROW_KEYCODE].includes(e.code)) {
      /* 4 */
      const el = tabRefs[prev].current;
      if (el) {
        el.focus();
      }
    }
  }

  const componentClassName = classnames('cn-c-tabs', className, {
    'cn-c-tabs--inverted': inverted === true,
  });

  const childrenWithProps = React.Children.map(tabs(), (child, i) => {
    if (React.isValidElement(child)) {
      const c = child as React.ReactElement<React.PropsWithChildren<Props>>;
      return React.cloneElement(c, {
        id: idVar[i],
        ariaLabelledBy: ariaLabelledByVar[i],
      });
    }
    return child;
  });

  return (
    <div className={componentClassName} {...other}>
      <div className="cn-c-tabs__header">
        <ul className="cn-c-tabs__list" role="tablist">
          {tabs().map((tab: any, i: number) => {
            const isActive = activeIndexState === i;
            return (
              <li
                className={classnames('cn-c-tabs__item', {
                  'cn-is-active': isActive,
                })}
                key={`tabs-item-${i}`}
                role="presentation"
              >
                <a
                  className="cn-c-tabs__link"
                  role="tab"
                  onClick={e => {
                    e.preventDefault();
                    onOpen(i);
                  }}
                  key={`tab-${i}`}
                  id={ariaLabelledByVar[i]}
                  onKeyDown={onKeyDown}
                  href={`#${idVar[i]}`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  aria-controls={idVar[i]}
                  ref={tabRefs[i]}
                  aria-label={tab.props.ariaLabel}
                >
                  {tab.props.title}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="cn-c-tabs__body">
        {childrenWithProps[activeIndexState]}
      </div>
    </div>
  );
};
