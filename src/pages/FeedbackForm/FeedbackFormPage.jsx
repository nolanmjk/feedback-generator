import { useState } from 'react';
import { Card, Form, Select, DatePicker, Input, Button, Rate, Typography, message, Row, Col, AutoComplete, Tag, Popconfirm } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { generateFeedback } from '../../utils/feedbackGenerator';
import { useAppContext } from '../../context/AppContext';
import FeedbackResult from '../../components/FeedbackResult';

const { TextArea } = Input;

export default function FeedbackFormPage() {
  const [form] = Form.useForm();
  const { saveToHistory, studentNames, addStudentName, deleteStudentName } = useAppContext();
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);
    // Save student name for future use
    addStudentName(values.studentName);

    setTimeout(() => {
      try {
        const text = generateFeedback({
          ...values,
          date: values.date?.format('YYYY年M月D日') || '',
        });
        setFeedback({ text, subject: values.subject, studentName: values.studentName, date: values.date?.format('YYYY年M月D日') });
        saveToHistory({
          studentName: values.studentName,
          subject: values.subject,
          date: values.date?.format('YYYY年M月D日'),
          classContent: values.classContent,
          ratings: { attention: values.attention, participation: values.participation, mastery: values.mastery },
          note: values.note,
          feedbackText: text,
          teacherName: values.teacherName,
        });
        message.success('评语已生成');
      } catch (err) {
        message.error('生成失败，请重试');
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  return (
    <div>
      <Card title="填写课堂信息" style={{ marginBottom: 24 }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ teacherName: '', attention: 4, participation: 4, mastery: 4, grade: '高三' }}
        >
          <Form.Item name="studentName" label="学生姓名" rules={[{ required: true, message: '请输入学生姓名' }]}>
            <AutoComplete
              placeholder="输入学生姓名（历史输入过的会自动联想）"
              filterOption={(input, option) => option.value.includes(input)}
              options={studentNames.map(n => ({ value: n, label: n }))}
            />
          </Form.Item>

          {studentNames.length > 0 && (
            <div style={{ marginTop: -16, marginBottom: 16 }}>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>已保存的学生：</Typography.Text>
              <div style={{ marginTop: 4 }}>
                {studentNames.map(name => (
                  <Tag
                    key={name}
                    closable
                    onClose={(e) => { e.preventDefault(); deleteStudentName(name); }}
                    style={{ marginBottom: 4, cursor: 'pointer' }}
                    onClick={() => form.setFieldsValue({ studentName: name })}
                  >
                    {name}
                  </Tag>
                ))}
              </div>
            </div>
          )}

          <Form.Item name="subject" label="科目" rules={[{ required: true, message: '请选择科目' }]}>
            <Select
              placeholder="选择科目"
              options={[
                { value: '数学', label: '数学' },
                { value: '物理', label: '物理' },
                { value: '化学', label: '化学' },
                { value: '英语', label: '英语' },
              ]}
            />
          </Form.Item>

          <Form.Item name="grade" label="年级" rules={[{ required: true, message: '请选择年级' }]}>
            <Select
              options={[
                { value: '初一', label: '初一' },
                { value: '初二', label: '初二' },
                { value: '初三', label: '初三' },
                { value: '高一', label: '高一' },
                { value: '高二', label: '高二' },
                { value: '高三', label: '高三' },
              ]}
            />
          </Form.Item>

          <Form.Item name="date" label="上课日期" rules={[{ required: true, message: '请选择日期' }]}>
            <DatePicker style={{ width: '100%' }} placeholder="选择日期" />
          </Form.Item>

          <Form.Item name="classContent" label="上课内容" rules={[{ required: true, message: '请输入上课内容' }]}>
            <TextArea rows={2} placeholder="例如：讲解了函数的单调性与极值，导数在高考中的应用" />
          </Form.Item>

          <Typography.Text strong style={{ display: 'block', marginBottom: 8 }}>学生表现评分</Typography.Text>
          <Row gutter={24}>
            <Col span={8}>
              <Form.Item name="attention" label="听课专注度">
                <Rate style={{ fontSize: 20 }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="participation" label="课堂参与度">
                <Rate style={{ fontSize: 20 }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="mastery" label="知识掌握度">
                <Rate style={{ fontSize: 20 }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="note" label="备注（可选）">
            <Input placeholder="补充说明，如：分类讨论弱、审题粗心、进步明显等" />
          </Form.Item>

          <Form.Item name="teacherName" label="老师姓名">
            <Input placeholder="可选，用于评语落款" style={{ width: 200 }} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} size="large">
              生成评语
            </Button>
          </Form.Item>
        </Form>
      </Card>

      {feedback && (
        <FeedbackResult
          feedback={feedback}
          onRegenerate={() => onFinish(form.getFieldsValue())}
        />
      )}
    </div>
  );
}
