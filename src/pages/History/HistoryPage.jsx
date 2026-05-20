import { Card, List, Typography, Tag, Button, Empty, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useAppContext } from '../../context/AppContext';

const { Paragraph } = Typography;

const subjectColors = { '数学': 'blue', '物理': 'purple', '化学': 'orange', '英语': 'green' };

export default function HistoryPage() {
  const { history, deleteFromHistory } = useAppContext();

  if (history.length === 0) {
    return (
      <Card title="历史记录">
        <Empty description="暂无历史记录，去生成第一条评语吧" />
      </Card>
    );
  }

  return (
    <Card title={`历史记录 (${history.length})`}>
      <List
        dataSource={history}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Popconfirm
                title="确定删除这条记录？"
                onConfirm={() => deleteFromHistory(item.id)}
                okText="删除"
                cancelText="取消"
              >
                <Button type="text" danger icon={<DeleteOutlined />} size="small">删除</Button>
              </Popconfirm>
            ]}
          >
            <List.Item.Meta
              title={
                <span>
                  <Tag color={subjectColors[item.subject] || 'default'}>{item.subject}</Tag>
                  {item.studentName} — {item.date}
                </span>
              }
              description={
                <Paragraph ellipsis={{ rows: 3, expandable: true, symbol: '展开' }} style={{ whiteSpace: 'pre-wrap' }}>
                  {item.feedbackText}
                </Paragraph>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
}
