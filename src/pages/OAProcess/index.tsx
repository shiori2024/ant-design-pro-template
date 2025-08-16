import React, { useState } from 'react';
import { Card, Table, Button, Modal, Form, Input, Select, DatePicker, Divider, message, Timeline } from 'antd';
import { PlusOutlined, FileTextOutlined, CheckCircleOutlined, ClockCircleOutlined, LeftCircleOutlined, SearchOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import moment from 'moment';

/**
 * OA流程页面组件
 * 提供流程列表展示、状态追踪和发起新流程功能
 */
const OAProcess: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();
  const [selectedProcess, setSelectedProcess] = useState<any>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  // 模拟流程数据
  const processData = [
    {
      id: 'PROC-20231116-001',
      title: '设备采购申请',
      type: '采购申请',
      status: '已完成',
     发起人: '张三',
      createTime: '2023-11-10',
      currentStep: '已审批',
      steps: [
        { time: '2023-11-10', title: '提交申请', description: '张三提交了设备采购申请', status: '完成' },
        { time: '2023-11-11', title: '部门审批', description: '李四审批通过', status: '完成' },
        { time: '2023-11-12', title: '财务审批', description: '王五审批通过', status: '完成' },
        { time: '2023-11-14', title: '总经理审批', description: '赵六审批通过', status: '完成' },
      ],
    },
    {
      id: 'PROC-20231116-002',
      title: '加班申请',
      type: '考勤申请',
      status: '处理中',
     发起人: '李四',
      createTime: '2023-11-15',
      currentStep: '部门审批',
      steps: [
        { time: '2023-11-15', title: '提交申请', description: '李四提交了加班申请', status: '完成' },
        { time: '2023-11-15', title: '部门审批', description: '张三处理中', status: '进行中' },
        { time: '', title: '人事审批', description: '', status: '待处理' },
      ],
    },
    {
      id: 'PROC-20231116-003',
      title: '请假申请',
      type: '考勤申请',
      status: '已拒绝',
     发起人: '王五',
      createTime: '2023-11-12',
      currentStep: '部门审批',
      steps: [
        { time: '2023-11-12', title: '提交申请', description: '王五提交了请假申请', status: '完成' },
        { time: '2023-11-13', title: '部门审批', description: '张三拒绝: 项目关键期，暂不批准', status: '拒绝' },
      ],
    },
    {
      id: 'PROC-20231116-004',
      title: '会议室预订',
      type: '资源申请',
      status: '待处理',
     发起人: '赵六',
      createTime: '2023-11-16',
      currentStep: '提交申请',
      steps: [
        { time: '2023-11-16', title: '提交申请', description: '赵六提交了会议室预订申请', status: '完成' },
        { time: '', title: '行政审批', description: '', status: '待处理' },
      ],
    },
  ];

  // 流程类型选项
  const processTypes = [
    { value: '采购申请', label: '采购申请' },
    { value: '考勤申请', label: '考勤申请' },
    { value: '资源申请', label: '资源申请' },
    { value: '报销申请', label: '报销申请' },
    { value: '其他', label: '其他' },
  ];

  // 表格列配置
  const columns = [
    {
      title: '流程编号',
      dataIndex: 'id',
      key: 'id',
      width: 120,
    },
    {
      title: '流程标题',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: any) => (
        <a onClick={() => showProcessDetail(record)}>{text}</a>
      ),
    },
    {
      title: '流程类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        let color = 'default';
        let icon = <ClockCircleOutlined />;

        if (status === '已完成') {
          color = 'success';
          icon = <CheckCircleOutlined />;
        } else if (status === '处理中') {
          color = 'processing';
        } else if (status === '已拒绝') {
          color = 'error';
          icon = <LeftCircleOutlined />;
        }

        return (
          <span className={`ant-tag ant-tag-${color}`}>
            {icon} {status}
          </span>
        );
      },
    },
    {
      title: '发起人',
      dataIndex: '发起人',
      key: '发起人',
      width: 80,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 100,
    },
    {
      title: '当前步骤',
      dataIndex: 'currentStep',
      key: 'currentStep',
      width: 100,
    },
    {
      title: '操作',
      key: 'action',
      width: 80,
      render: (_, record: any) => (
        <Button size="small" onClick={() => showProcessDetail(record)}>详情</Button>
      ),
    },
  ];

  // 显示流程详情
  const showProcessDetail = (record: any) => {
    setSelectedProcess(record);
    setDetailVisible(true);
  };

  // 提交新流程
  const handleSubmit = () => {
    form.validateFields().then((values) => {
      // 这里可以添加提交逻辑
      message.success('流程创建成功！');
      form.resetFields();
      setVisible(false);
    });
  };

  return (
    <PageContainer title="我的OA流程">
      <div className="oa-process-page" style={{ padding: 24, background: '#fafafa' }}>
        {/* 操作栏 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setVisible(true)}
          >
            发起新流程
          </Button>
          <div style={{ display: 'flex', gap: 8 }}>
            <Input
              placeholder="搜索流程..."
              prefix={<SearchOutlined />}
              style={{ width: 200 }}
            />
            <Select
              placeholder="流程类型"
              style={{ width: 150 }}
              options={processTypes}
            />
            <Select
              placeholder="流程状态"
              style={{ width: 150 }}
              options={[
                { value: 'all', label: '全部状态' },
                { value: '已完成', label: '已完成' },
                { value: '处理中', label: '处理中' },
                { value: '待处理', label: '待处理' },
                { value: '已拒绝', label: '已拒绝' },
              ]}
            />
          </div>
        </div>

        {/* 流程列表卡片 */}
        <Card title="我的流程" bordered={false} style={{ marginBottom: 24 }}>
          <Table
            columns={columns}
            dataSource={processData}
            pagination={{ pageSize: 10 }}
            rowKey="id"
            scroll={{ x: 'max-content' }}
          />
        </Card>

        {/* 待我审批卡片 */}
        <Card title="待我审批" bordered={false} style={{ marginBottom: 24 }}>
          <Table
            columns={columns}
            dataSource={processData.filter(item => ['处理中', '待处理'].includes(item.status))}
            pagination={{ pageSize: 5 }}
            rowKey="id"
            scroll={{ x: 'max-content' }}
          />
        </Card>

        {/* 常用流程卡片 */}
        <Card title="常用流程" bordered={false}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { title: '采购申请', icon: <FileTextOutlined />, color: '#1890ff' },
              { title: '请假申请', icon: <ClockCircleOutlined />, color: '#52c41a' },
              { title: '报销申请', icon: <CheckCircleOutlined />, color: '#faad14' },
              { title: '会议室预订', icon: <LeftCircleOutlined />, color: '#eb2f96' },
            ].map((item, index) => (
              <Button
                key={index}
                type="default"
                icon={item.icon}
                style={{
                  flexDirection: 'column',
                  height: 100,
                  justifyContent: 'center',
                  borderColor: item.color,
                  color: item.color,
                }}
                onClick={() => setVisible(true)}
              >
                <span style={{ marginBottom: 8 }}>{item.icon}</span>
                <span>{item.title}</span>
              </Button>
            ))}
          </div>
        </Card>

        {/* 发起新流程模态框 */}
        <Modal
          title="发起新流程"
          visible={visible}
          onOk={handleSubmit}
          onCancel={() => setVisible(false)}
          width={600}
        >
          <Form
            form={form}
            layout="vertical"
            initialValues={{
              processType: '采购申请',
              applyDate: moment(),
            }}
          >
            <Form.Item
              name="processType"
              label="流程类型"
              rules={[{ required: true, message: '请选择流程类型' }]}
            >
              <Select options={processTypes} />
            </Form.Item>
            <Form.Item
              name="title"
              label="流程标题"
              rules={[{ required: true, message: '请输入流程标题' }]}
            >
              <Input placeholder="请输入流程标题" />
            </Form.Item>
            <Form.Item
              name="applyDate"
              label="申请日期"
              rules={[{ required: true, message: '请选择申请日期' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              name="description"
              label="申请说明"
              rules={[{ required: true, message: '请输入申请说明' }]}
            >
              <Input.TextArea rows={4} placeholder="请输入申请说明" />
            </Form.Item>
          </Form>
        </Modal>

        {/* 流程详情模态框 */}
        {selectedProcess && (
          <Modal
            title={`流程详情 - ${selectedProcess.title}`}
            visible={detailVisible}
            onCancel={() => setDetailVisible(false)}
            width={800}
            footer={null}
          >
            <div style={{ padding: 20 }}>
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <h3 style={{ margin: 0 }}>{selectedProcess.title}</h3>
                  <span
                    className={`ant-tag ant-tag-${
                      selectedProcess.status === '已完成' ? 'success'
                        : selectedProcess.status === '处理中' ? 'processing'
                        : selectedProcess.status === '已拒绝' ? 'error'
                        : 'default'
                    }`}
                  >
                    {selectedProcess.status}
                  </span>
                </div>
                <Divider />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 20 }}>
                  <div>
                    <p><strong>流程编号:</strong> {selectedProcess.id}</p>
                    <p><strong>流程类型:</strong> {selectedProcess.type}</p>
                  </div>
                  <div>
                    <p><strong>发起人:</strong> {selectedProcess.发起人}</p>
                    <p><strong>创建时间:</strong> {selectedProcess.createTime}</p>
                  </div>
                </div>
                <Divider />
                <h4>流程进度</h4>
                <Timeline mode="left">
                  {selectedProcess.steps.map((step: any, index: number) => (
                    <Timeline.Item
                      key={index}
                      status={
                        step.status === '完成' ? 'success'
                          : step.status === '拒绝' ? 'error'
                          : step.status === '进行中' ? 'process'
                          : 'default'
                      }
                      dot={
                        step.status === '完成' ? <CheckCircleOutlined /> :
                        step.status === '拒绝' ? <LeftCircleOutlined /> :
                        step.status === '进行中' ? <ClockCircleOutlined /> :
                        undefined
                      }
                      time={step.time || '待处理'}
                    >
                      <div>
                        <h5>{step.title}</h5>
                        {step.description && <p>{step.description}</p>}
                      </div>
                    </Timeline.Item>
                  ))}
                </Timeline>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </PageContainer>
  );
};

export default OAProcess;