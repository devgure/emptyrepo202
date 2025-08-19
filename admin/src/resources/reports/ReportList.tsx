import { List, Datagrid, TextField, DateField } from 'react-admin';

export const ReportList = (props) => (
  <List {...props}>
    <Datagrid>
      <TextField source="id" />
      <TextField source="reason" />
      <DateField source="createdAt" />
    </Datagrid>
  </List>
);
