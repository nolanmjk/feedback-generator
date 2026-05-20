import { Card, Button, Typography, message, Tag } from 'antd';
import { CopyOutlined, ReloadOutlined } from '@ant-design/icons';

const { Paragraph } = Typography;

export default function FeedbackResult({ feedback, onRegenerate }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(feedback.text).then(() => {
      message.success('已复制到剪贴板，可直接粘贴到微信发送给家长');
    }).catch(() => {
      message.error('复制失败，请手动复制');
    });
  };

  return (
    <Card
      title="评语结果"
      extra={
        <div style={{ display: 'flex', gap: 8 }}>
          <Tag color="blue">{feedback.subject}</Tag>
          <Button icon={<ReloadOutlined />} onClick={onRegenerate}>重新生成</Button>
          <Button type="primary" icon={<CopyOutlined />} onClick={handleCopy}>复制评语</Button>
        </div>
      }
    >
      <Paragraph style={{ whiteSpace: 'pre-wrap', lineHeight: 2, fontSize: 15 }}>
        {feedback.text}
      </Paragraph>
    </Card>
  );
}
