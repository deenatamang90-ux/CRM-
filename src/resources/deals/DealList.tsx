import { List, Datagrid, TextField, NumberField } from 'react-admin';

export const DealList = () => (
  <List>
    <Datagrid>
      <TextField source="title" />
      <TextField source="stage" />
      <NumberField source="value" />
    </Datagrid>
  </List>
);
