import React, { useState, useEffect } from 'react';
import {
  Table,
  Input,
  Select,
  Button,
  Modal,
  Form,
  Radio,
  Divider,
  Tag,
  Space,
  Pagination,
} from 'antd';
import {
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  EyeOutlined,
  FilterOutlined,
  BookOutlined,
} from '@ant-design/icons';

/**
 * 试题库页面组件
 * 提供试题列表展示、筛选、搜索和详情查看功能
 */
export default function QuestionBank() {
  // 状态管理
  const [questions, setQuestions] = useState<any[]>([]);
  const [filteredQuestions, setFilteredQuestions] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  /**
   * 模拟试题数据
   * 在实际项目中，应从API获取
   */
  useEffect(() => {
    const mockQuestions = [
      {
        id: 1,
        title: 'React中setState是同步还是异步的？',
        content: '请详细解释React中setState的执行机制，以及在哪些情况下是同步的，哪些情况下是异步的。',
        category: '前端框架',
        difficulty: '中等',
        type: '简答题',
        options: null,
        answer: 'setState在大多数情况下是异步的...',
        createTime: '2023-05-10',
      },
      {
        id: 2,
        title: '以下哪个不是CSS布局方式？',
        content: '请选择不属于CSS布局方式的选项。',
        category: 'CSS',
        difficulty: '简单',
        type: '单选题',
        options: [
          { id: 'A', text: 'Flexbox' },
          { id: 'B', text: 'Grid' },
          { id: 'C', text: 'Table' },
          { id: 'D', text: 'React' },
        ],
        answer: 'D',
        createTime: '2023-05-12',
      },
      {
        id: 3,
        title: '什么是闭包？闭包有哪些用途？',
        content: '请解释JavaScript中闭包的概念，并举例说明其实际应用场景。',
        category: 'JavaScript',
        difficulty: '困难',
        type: '简答题',
        options: null,
        answer: '闭包是指函数能够访问其词法作用域之外的变量...',
        createTime: '2023-05-15',
      },
      {
        id: 4,
        title: 'HTTP状态码中，404表示什么？',
        content: '请选择HTTP状态码404的正确含义。',
        category: '网络',
        difficulty: '简单',
        type: '单选题',
        options: [
          { id: 'A', text: '请求成功' },
          { id: 'B', text: '未找到资源' },
          { id: 'C', text: '服务器错误' },
          { id: 'D', text: '权限不足' },
        ],
        answer: 'B',
        createTime: '2023-05-20',
      },
      {
        id: 5,
        title: 'React Hooks的使用规则是什么？',
        content: '请简述React Hooks的使用规则，并说明为什么需要遵循这些规则。',
        category: '前端框架',
        difficulty: '中等',
        type: '简答题',
        options: null,
        answer: '1. 只能在函数组件的顶层调用Hooks...',
        createTime: '2023-05-25',
      },
      // 更多模拟数据...
    ];

    // 生成更多模拟数据
    for (let i = 6; i <= 30; i++) {
      const categories = ['前端框架', 'JavaScript', 'CSS', 'HTML', '网络', '性能优化'];
      const difficulties = ['简单', '中等', '困难'];
      const types = ['单选题', '多选题', '判断题', '简答题'];

      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
      const randomType = types[Math.floor(Math.random() * types.length)];

      mockQuestions.push({
        id: i,
        title: `测试题目${i}: ${randomCategory}相关问题`,
        content: `这是一个${randomDifficulty}难度的${randomType}，属于${randomCategory}分类。`,
        category: randomCategory,
        difficulty: randomDifficulty,
        type: randomType,
        options: randomType === '单选题' || randomType === '多选题' ? [
          { id: 'A', text: '选项A' },
          { id: 'B', text: '选项B' },
          { id: 'C', text: '选项C' },
          { id: 'D', text: '选项D' },
        ] : null,
        answer: randomType === '单选题' || randomType === '判断题' ? 'A' : '闭包是指函数能够访问其词法作用域之外的变量...',
        createTime: `2023-0${Math.floor(Math.random() * 3) + 6}-${Math.floor(Math.random() * 20) + 10}`,
      });
    }

    setQuestions(mockQuestions);
    setFilteredQuestions(mockQuestions);
  }, []);

  /**
   * 筛选试题
   */
  useEffect(() => {
    let result = questions;

    // 应用分类筛选
    if (category !== 'all') {
      result = result.filter(question => question.category === category);
    }

    // 应用难度筛选
    if (difficulty !== 'all') {
      result = result.filter(question => question.difficulty === difficulty);
    }

    // 应用搜索筛选
    if (searchText) {
      const lowerSearchText = searchText.toLowerCase();
      result = result.filter(
        question =>
          question.title.toLowerCase().includes(lowerSearchText) ||
          question.content.toLowerCase().includes(lowerSearchText) ||
          question.category.toLowerCase().includes(lowerSearchText)
      );
    }

    setFilteredQuestions(result);
    setCurrentPage(1); // 重置到第一页
  }, [searchText, category, difficulty, questions]);

  /**
   * 查看试题详情
   * @param question 试题对象
   */
  const handleViewDetail = (question: any) => {
    setCurrentQuestion(question);
    setVisible(true);
  };

  /**
   * 关闭详情模态框
   */
  const handleCloseModal = () => {
    setVisible(false);
    setCurrentQuestion(null);
  };

  /**
   * 分页处理
   * @param page 当前页码
   */
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // 表格列定义
  const columns = [
    {
      title: '题号',
      dataIndex: 'id',
      width: 80,
    },
    {
      title: '题目',
      dataIndex: 'title',
      width: 300,
      ellipsis: true,
      render: (text: string, record: any) => (
        <a onClick={() => handleViewDetail(record)}>{text}</a>
      ),
    },
    {
      title: '分类',
      dataIndex: 'category',
      width: 120,
      filters: [
        { text: '全部', value: 'all' },
        { text: '前端框架', value: '前端框架' },
        { text: 'JavaScript', value: 'JavaScript' },
        { text: 'CSS', value: 'CSS' },
        { text: 'HTML', value: 'HTML' },
        { text: '网络', value: '网络' },
        { text: '性能优化', value: '性能优化' },
      ],
      onFilter: (value: string) => setCategory(value),
      render: (category: string) => (
        <Tag color={getCategoryColor(category)}>{category}</Tag>
      ),
    },
    {
      title: '题型',
      dataIndex: 'type',
      width: 100,
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      width: 100,
      filters: [
        { text: '全部', value: 'all' },
        { text: '简单', value: '简单' },
        { text: '中等', value: '中等' },
        { text: '困难', value: '困难' },
      ],
      onFilter: (value: string) => setDifficulty(value),
      render: (difficulty: string) => (
        <Tag color={getDifficultyColor(difficulty)}>{difficulty}</Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 120,
    },
    {
      title: '操作',
      width: 120,
      render: (_, record: any) => (
        <Space size="middle">
          <Button
            type="primary"
            icon={<EyeOutlined />}
            size="small"
            onClick={() => handleViewDetail(record)}
          >
            查看
          </Button>
          <Button icon={<EditOutlined />} size="small">
            编辑
          </Button>
        </Space>
      ),
    },
  ];

  /**
   * 根据分类获取标签颜色
   * @param category 分类名称
   * @returns 颜色代码
   */
  function getCategoryColor(category: string) {
    const colorMap: Record<string, string> = {
      '前端框架': '#FA8C16',
      'JavaScript': '#1890FF',
      'CSS': '#722ED1',
      'HTML': '#F5222D',
      '网络': '#52C41A',
      '性能优化': '#13C2C2',
    };
    return colorMap[category] || '#8C8C8C';
  }

  /**
   * 根据难度获取标签颜色
   * @param difficulty 难度级别
   * @returns 颜色代码
   */
  function getDifficultyColor(difficulty: string) {
    const colorMap: Record<string, string> = {
      '简单': '#52C41A',
      '中等': '#FA8C16',
      '困难': '#F5222D',
    };
    return colorMap[difficulty] || '#8C8C8C';
  }

  // 计算当前页显示的数据
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = filteredQuestions.slice(startIndex, endIndex);

  return (
    <div className="question-bank-container" style={{ padding: '24px', background: '#fafafa', minHeight: '100%' }}>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
          <BookOutlined style={{ marginRight: '8px' }} /> 试题库
        </h1>
        <Button type="primary" icon={<PlusOutlined />}>新增试题</Button>
      </div>

      {/* 搜索和筛选区域 */}
      <div
        style={{
          background: 'white',
          padding: '16px',
          borderRadius: '8px',
          marginBottom: '24px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        }}
      >
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Input
            placeholder="搜索题目、内容或分类..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            style={{ width: '300px' }}
          />

          <Select
            placeholder="选择分类"
            value={category}
            onChange={setCategory}
            style={{ width: '180px' }}
          >
            <Select.Option value="all">全部</Select.Option>
            <Select.Option value="前端框架">前端框架</Select.Option>
            <Select.Option value="JavaScript">JavaScript</Select.Option>
            <Select.Option value="CSS">CSS</Select.Option>
            <Select.Option value="HTML">HTML</Select.Option>
            <Select.Option value="网络">网络</Select.Option>
            <Select.Option value="性能优化">性能优化</Select.Option>
          </Select>

          <Select
            placeholder="选择难度"
            value={difficulty}
            onChange={setDifficulty}
            style={{ width: '180px' }}
          >
            <Select.Option value="all">全部</Select.Option>
            <Select.Option value="简单">简单</Select.Option>
            <Select.Option value="中等">中等</Select.Option>
            <Select.Option value="困难">困难</Select.Option>
          </Select>

          <Button
            icon={<FilterOutlined />}
            onClick={() => {
              setSearchText('');
              setCategory('all');
              setDifficulty('all');
            }}
          >
            重置筛选
          </Button>
        </div>
      </div>

      {/* 试题表格 */}
      <div style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
        <Table
          columns={columns}
          dataSource={currentData}
          pagination={false}
          rowKey="id"
          scroll={{ x: 'max-content' }}
        />

        {/* 分页 */}
        <div style={{ padding: '16px', display: 'flex', justifyContent: 'flex-end' }}>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={filteredQuestions.length}
            onChange={handlePageChange}
            showSizeChanger={false}
          />
        </div>
      </div>

      {/* 试题详情模态框 */}
      <Modal
        title={`试题详情 #${currentQuestion?.id}`}
        visible={visible}
        onCancel={handleCloseModal}
        footer={null}
        width={800}
      >
        {currentQuestion && (
          <div style={{ padding: '16px' }}>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <Tag color={getCategoryColor(currentQuestion.category)} style={{ marginRight: '8px' }}>
                  {currentQuestion.category}
                </Tag>
                <Tag color={getDifficultyColor(currentQuestion.difficulty)} style={{ marginRight: '8px' }}>
                  {currentQuestion.difficulty}
                </Tag>
                <span>{currentQuestion.type}</span>
              </div>
              <h3 style={{ margin: '16px 0' }}>{currentQuestion.title}</h3>
              <div style={{ marginBottom: '16px' }}>{currentQuestion.content}</div>

              {currentQuestion.options && (
                <div style={{ marginBottom: '16px' }}>
                  <p style={{ marginBottom: '8px', fontWeight: 'bold' }}>选项：</p>
                  <Form layout="vertical">
                    {currentQuestion.options.map((option: any) => (
                      <Form.Item key={option.id} style={{ marginBottom: '8px' }}>
                        <Radio.Group disabled value={currentQuestion.answer}>
                          <Radio value={option.id}>{option.id}. {option.text}</Radio>
                        </Radio.Group>
                      </Form.Item>
                    ))}
                  </Form>
                </div>
              )}

              <Divider />

              <div>
                <p style={{ marginBottom: '8px', fontWeight: 'bold' }}>答案：</p>
                <div style={{ padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
                  {currentQuestion.answer}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}