import { List, Datagrid, TextField, DateField } from 'react-admin';

export const NoteList = () => (
  <List>
    <Datagrid>
      <TextField source="author" />
      <TextField source="content" />
      <DateField source="created_at" />
    </Datagrid>
  </List>
);
