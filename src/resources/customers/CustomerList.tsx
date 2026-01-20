import { List, Datagrid, TextField, EmailField, TextInput } from 'react-admin';

export const CustomerList = () => (
  <List filters={[<TextInput source="q" alwaysOn label="Search" />]}>
    <Datagrid rowClick="show">
      <TextField source="name" />
      <EmailField source="email" />
      <TextField source="status" />
    </Datagrid>
  </List>
);
