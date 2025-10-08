import React from 'react';
import Layout from '../components/common/Layout';
import TaskList from '../components/tasks/TaskList';

const Dashboard = () => {
  return (
    <Layout>
      <TaskList />
    </Layout>
  );
};

export default Dashboard;
