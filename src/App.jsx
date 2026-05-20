import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { FormOutlined, HistoryOutlined } from '@ant-design/icons';
import './App.css';

const { Header, Content, Footer } = Layout;

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { key: '/', icon: <FormOutlined />, label: '生成评语' },
    { key: '/history', icon: <HistoryOutlined />, label: '历史记录' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header className="app-header">
        <h2>教培反馈助手</h2>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={items}
          onClick={({ key }) => navigate(key)}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content className="app-content">
        <Outlet />
      </Content>
      <Footer style={{ textAlign: 'center', color: '#999' }}>
        教培反馈助手 — 让每一次课后沟通都专业高效
      </Footer>
    </Layout>
  );
}
