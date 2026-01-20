import { Admin, Resource } from 'react-admin';
import { dataProvider } from './dataProvider';
import { authProvider } from './authProvider';
import { Dashboard } from './dashboard/Dashboard';

import { CustomerList } from './resources/customers/CustomerList';
import { CustomerCreate } from './resources/customers/CustomerCreate';
import { CustomerEdit } from './resources/customers/CustomerEdit';
import { CustomerShow } from './resources/customers/CustomerShow';
import { CompanyList } from './resources/companies/CompanyList';
import { DealList } from './resources/deals/DealList';
import { TaskList } from './resources/tasks/TaskList';
import { NoteList } from './resources/notes/NoteList';

export const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    dashboard={Dashboard}
  >
    <Resource name="customers" list={CustomerList} create={CustomerCreate} edit={CustomerEdit} show={CustomerShow} />
    <Resource name="companies" list={CompanyList} />
    <Resource name="deals" list={DealList} />
    <Resource name="tasks" list={TaskList} />
    <Resource name="notes" list={NoteList} />
  </Admin>
);
