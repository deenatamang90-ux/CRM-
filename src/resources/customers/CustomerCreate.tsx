import { Create, SimpleForm, TextInput } from 'react-admin';

export const CustomerCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" />
      <TextInput source="email" />
      <TextInput source="status" />
    </SimpleForm>
  </Create>
);
