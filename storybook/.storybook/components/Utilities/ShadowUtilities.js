import React, { Component } from 'react';
import { Hr } from '../../../src';
import '../../../src/components/Utilities/Utilities.scss';
import './Utilities.css';

export class ShadowUtilities extends Component {
  render() {
    return (
      <div className="sg-utility-demo">
        <code>cn-u-box-shadow-sm</code>
        <div className="cn-u-box-shadow-sm sg-demo-box">Small box shadow</div>

        <Hr />

        <code>cn-u-box-shadow-md</code>
        <div className="cn-u-box-shadow-md sg-demo-box">Medium box shadow</div>

        <Hr />

        <code>cn-u-box-shadow-lg</code>
        <div className="cn-u-box-shadow-lg sg-demo-box">Large box shadow</div>
      </div>
    );
  }
}
