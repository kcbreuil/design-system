import React, { Component } from 'react';
import { TextPassage } from '../../../src';
import '../../../src/components/Utilities/Utilities.scss';
import './Utilities.css';
import { Hr } from '../../../src';

export class VisibilityUtilities extends Component {
  render() {
    return (
      <div className="sg-utility-demo">
        <code>cn-u-is-hidden</code>
        <TextPassage>
          The heading below is hidden from all users. Inspect the element to see
          this class applied to an `h2` tag.
        </TextPassage>
        <h2 className="cn-u-is-hidden">
          Completely remove from the flow and screen readers.
        </h2>

        <Hr />
        <code>cn-u-is-vishidden</code>
        <TextPassage>
          The heading below is visually hidden but appears to screenreaders.
          Inspect the element to see this class applied to an `h2` tag.
        </TextPassage>
        <h2 className="cn-u-is-vishidden">
          Hides from screens but leaves content available to assitive
          technologies.
        </h2>
      </div>
    );
  }
}
