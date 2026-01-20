import { Show, SimpleShowLayout, TextField } from 'react-admin';

export const CustomerShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="name" />
      <TextField source="email" />
      <TextField source="status" />
    </SimpleShowLayout>
  </Show>
);
