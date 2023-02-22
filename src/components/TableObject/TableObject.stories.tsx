import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { TableObject } from './TableObject';
import { TableObjectHeader } from '../TableObjectHeader/TableObjectHeader';
import { TableObjectBody } from '../TableObjectBody/TableObjectBody';
import { Table } from '../Table/Table';
import { TableHeader } from '../TableHeader/TableHeader';
import { TableBody } from '../TableBody/TableBody';
import { TableRow } from '../TableRow/TableRow';
import { TableCell } from '../TableCell/TableCell';
import { Toolbar } from '../Toolbar/Toolbar';
import { ToolbarItem } from '../ToolbarItem/ToolbarItem';

export default {
  title: 'Organisms/Tables/Table Object',
  component: TableObject,
  subcomponents: {
    TableObjectHeader,
    TableObjectBody,
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableCell,
  },
} as ComponentMeta<typeof TableObject>;

const Template: ComponentStory<typeof TableObject> = args => (
  <TableObject {...args}>
    <TableObjectHeader>
      <Toolbar>
        <ToolbarItem>
          <div className="fpo">Toolbar Item</div>
        </ToolbarItem>
      </Toolbar>{' '}
    </TableObjectHeader>
    <TableObjectBody>
      <Table caption="This is a table caption and it is required">
        <TableHeader>
          <TableRow>
            <TableCell tagName="th">Table heading</TableCell>
            <TableCell tagName="th">Table heading</TableCell>
            <TableCell tagName="th">Table heading</TableCell>
            <TableCell tagName="th">Table heading</TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableObjectBody>
  </TableObject>
);

const OverflowTemplate: ComponentStory<typeof TableObject> = args => (
  <TableObject {...args}>
    <TableObjectHeader>
      <Toolbar>
        <ToolbarItem>
          <div className="fpo">Toolbar Item</div>
        </ToolbarItem>
      </Toolbar>{' '}
    </TableObjectHeader>
    <TableObjectBody>
      <Table
        caption="This is a table caption and it is required"
        behavior="overflow"
      >
        <TableHeader>
          <TableRow>
            <TableCell tagName="th">Table heading</TableCell>
            <TableCell tagName="th">Table heading</TableCell>
            <TableCell tagName="th">Table heading</TableCell>
            <TableCell tagName="th">Table heading</TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>

            <TableCell>Value</TableCell>
            <TableCell>Value</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableObjectBody>
  </TableObject>
);

export const Default = Template.bind({});
Default.args = {};

export const Overflow = OverflowTemplate.bind({});
Overflow.args = {};
