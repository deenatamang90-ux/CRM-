import { List, Datagrid, TextField, DateField } from 'react-admin';

export const TaskList = () => (
  <List>
    <Datagrid>
      <TextField source="title" />
      <DateField source="due" />
    </Datagrid>
  </List>
);
