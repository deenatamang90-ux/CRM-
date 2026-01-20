import { List, Datagrid, TextField } from 'react-admin';

export const CompanyList = () => (
  <List>
    <Datagrid>
      <TextField source="name" />
      <TextField source="industry" />
    </Datagrid>
  </List>
);
