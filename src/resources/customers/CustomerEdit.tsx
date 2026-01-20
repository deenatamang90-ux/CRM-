import { Edit, SimpleForm, TextInput } from 'react-admin';

export const CustomerEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" />
      <TextInput source="email" />
      <TextInput source="status" />
    </SimpleForm>
  </Edit>
);
