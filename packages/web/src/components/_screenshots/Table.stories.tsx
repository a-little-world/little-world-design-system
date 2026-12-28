import React from 'react';

import Table, { Column } from '../Table/Table';
import Frame from './Frame';

export default {
  title: 'Screenshots/Table',
  args: { disabled: false },
};

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const USERS: User[] = [
  { id: 1, name: 'Alice Martin', email: 'alice@example.com', role: 'Admin' },
  { id: 2, name: 'Bob Chen', email: 'bob@example.com', role: 'Editor' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer' },
  { id: 4, name: 'Eva Müller', email: 'eva@example.com', role: 'Editor' },
];

const COLUMNS: Column<User>[] = [
  { key: 'name', header: 'Name', accessor: u => u.name, sortable: true },
  { key: 'email', header: 'Email', accessor: u => u.email, sortable: true },
  { key: 'role', header: 'Role', accessor: u => u.role },
];

export const Default = () => (
  <Frame hasDisabledState={false} width={640}>
    <Table columns={COLUMNS} data={USERS} rowKey={u => u.id} caption="Users" />
  </Frame>
);

export const States = () => (
  <Frame hasDisabledState={false} width={640}>
    <Table
      columns={COLUMNS}
      data={[]}
      rowKey={u => u.id}
      loading
      caption="Loading"
    />
    <Table
      columns={COLUMNS}
      data={[]}
      rowKey={u => u.id}
      emptyMessage="No users found."
      caption="Empty"
    />
  </Frame>
);
