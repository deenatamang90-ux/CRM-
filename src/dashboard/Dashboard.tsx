import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Box, Divider, List, ListItem, ListItemText } from '@mui/material';
import { useDataProvider } from 'react-admin';

type KPIProps = {
  title: string;
  value: string | number;
};

const KPI = ({ title, value }: KPIProps) => (
  <Card sx={{ minWidth: 150, flex: 1 }}>
    <CardContent>
      <Typography variant="subtitle2" color="text.secondary">
        {title}
      </Typography>
      <Typography variant="h4">{value}</Typography>
    </CardContent>
  </Card>
);

type Activity = {
  id: number;
  content: string;
  timestamp: string;
};

export const Dashboard: React.FC = () => {
  const dataProvider = useDataProvider();

  const [totalCustomers, setTotalCustomers] = useState<number>(0);
  const [activeLeads, setActiveLeads] = useState<number>(0);
  const [monthlySales, setMonthlySales] = useState<number>(0);
  const [openTasks, setOpenTasks] = useState<number>(0);
  const [recentActivities, setRecentActivities] = useState<Activity[]>([]);

 useEffect(() => {
  const fetchData = async () => {
    try {
      const customers = await dataProvider.getList('customers', { pagination: { page: 1, perPage: 1000 }, sort: { field: 'id', order: 'ASC' }, filter: {} });
      setTotalCustomers(customers.total || 0);

      const leads = await dataProvider.getList('deals', { pagination: { page: 1, perPage: 1000 }, sort: { field: 'id', order: 'ASC' }, filter: { stage: 'New' } });
      setActiveLeads(leads.total || 0);

      const allDeals = await dataProvider.getList('deals', { pagination: { page: 1, perPage: 1000 }, sort: { field: 'id', order: 'ASC' }, filter: {} });
      const monthlyDeals = allDeals.data.filter(d => {
        const date = new Date(d.createdAt || Date.now());
        const now = new Date();
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
      });
      const salesSum = monthlyDeals.reduce((sum, d) => sum + (d.value || 0), 0);
      setMonthlySales(salesSum);

      const tasks = await dataProvider.getList('tasks', { pagination: { page: 1, perPage: 1000 }, sort: { field: 'id', order: 'ASC' }, filter: { status: 'Open' } });
      setOpenTasks(tasks.total || 0);
    } catch (error) {
      console.error(error);
    }
  };

  fetchData();
}, [dataProvider]);

  const KPIs = [
    { title: 'Total Customers', value: totalCustomers },
    { title: 'Active Leads', value: activeLeads },
    { title: 'Monthly Sales', value: `$${monthlySales}` },
    { title: 'Open Tasks', value: openTasks },
  ];

  return (
    <Box sx={{ padding: 2 }}>
      {/* KPI Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        {KPIs.map((kpi, idx) => (
          <KPI key={idx} title={kpi.title} value={kpi.value} />
        ))}
      </Box>

      {/* Recent Activity */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Activity
          </Typography>
          <Divider sx={{ mb: 2 }} />
          {recentActivities.length === 0 ? (
            <Typography color="text.secondary">No recent activity</Typography>
          ) : (
            <List>
              {recentActivities.map(activity => (
                <ListItem key={activity.id} divider>
                  <ListItemText
                    primary={activity.content}
                    secondary={activity.timestamp}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};
