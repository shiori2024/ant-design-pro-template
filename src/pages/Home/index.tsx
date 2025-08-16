import React, { useState, useEffect } from 'react';
import { Card, Avatar, Progress, Statistic, Row, Col, Typography, Divider, Badge, Tag, Space } from 'antd';
import { ClockCircleOutlined, CheckCircleOutlined, UserOutlined, CalendarOutlined, BookOutlined } from '@ant-design/icons';
import { Pie } from '@ant-design/plots';
import { currentUser as queryCurrentUser } from '@/services/ant-design-pro/api';
import { PageContainer } from '@ant-design/pro-components'; // 引入PageContainer
import styles from './index.less';

/**
 * 首页组件
 * 展示欢迎用户、流程办结、学习进度和学习课程等内容
 */
const Home: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<API.CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  // 模拟数据 - 实际项目中应从API获取
  const learningProgress = [
    { name: 'React基础', percent: 85 },
    { name: 'Ant Design', percent: 60 },
    { name: 'TypeScript', percent: 45 },
  ];

  const processStats = {
    total: 12,
    completed: 8,
    pending: 4,
  };

  // 学习时长统计 (小时)
  const studyTimeStats = {
    total: 36,
    thisWeek: 8.5,
    averageDaily: 1.2,
  };

  // 流程办结饼图数据
  const processPieData = [
    { name: '已完成', value: processStats.completed },
    { name: '待处理', value: processStats.pending },
  ];

  // 课程数据
  const courses = [
    {
      id: 1,
      name: '线上课1',
      type: '必修课',
      progress: 100,
      cover: 'https://gw.alipayobjects.com/zos/rmsportal/fcHMVNCjPOsbUGdEduuv.jpeg',
    },
    {
      id: 2,
      name: '线上课2',
      type: '选修课',
      progress: 0,
      cover: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
    },
    {
      id: 3,
      name: '线上课3',
      type: '必修课',
      progress: 0,
      cover: 'https://gw.alipayobjects.com/zos/rmsportal/XuVpGqBFxXplzvLjJBZB.svg',
    },
  ];

  // 获取当前用户信息
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const response = await queryCurrentUser();
        setCurrentUser(response.data);
      } catch (error) {
        console.error('Failed to fetch user info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  if (loading) {
    return <div className={styles.loading}>加载中...</div>;
  }

  // 饼图配置
  const pieConfig = {
    data: processPieData,
    angleField: 'value',
    colorField: 'name',
    radius: '60%',
    label: {
      formatter: ({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`,
    },
    legend: {
      position: 'bottom',
    },
    tooltip: {},
  };

  return (
    <PageContainer title="首页">
      <div className="home-page" style={{ padding: 24, background: '#fafafa' }}>
        {/* 欢迎区域 */}
        <div className={styles.welcomeArea}>
          <Avatar
            size={64}
            src={currentUser?.avatar || undefined}
            icon={!currentUser?.avatar && <UserOutlined />}
            className={styles.avatar}
          />
          <div className={styles.welcomeText}>
            <Typography.Title level={3} className={styles.welcomeTitle}>
              欢迎回来，{currentUser?.name || '用户'}
            </Typography.Title>
            <Typography.Text type="secondary" className={styles.dateInfo}>
              今天是 {new Date().toLocaleDateString('zh-CN', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric', 
                weekday: 'long' 
              })}
            </Typography.Text>
            <Typography.Text type="secondary" className={styles.greeting}>
              祝您工作顺利，生活愉快！
            </Typography.Text>
          </div>
        </div>

        <Divider />

        {/* 统计卡片区域 */}
        <Row gutter={[16, 16]} className={styles.statsRow}>
          {/* 流程办结卡片 */}
          <Col xs={24} md={12} lg={6}>
            <Card title="流程办结" bordered={false} className={styles.statCard}>
              <Statistic
                title="总流程数"
                value={processStats.total}
                prefix={<ClockCircleOutlined />}
              />
              <div className={styles.processStats}>
                <div className={styles.processStatItem}>
                  <Statistic 
                    title="已完成" 
                    value={processStats.completed} 
                    prefix={<CheckCircleOutlined className="success" />} 
                  />
                </div>
                <div className={styles.processStatItem}>
                  <Statistic 
                    title="待处理" 
                    value={processStats.pending} 
                    prefix={<ClockCircleOutlined className="warning" />} 
                  />
                </div>
              </div>
              <div className={styles.chartContainer}>
                <Pie {...pieConfig} />
              </div>
            </Card>
          </Col>

          {/* 课程进度卡片 */}
          <Col xs={24} md={12} lg={6}>
            <Card title="课程进度" bordered={false} className={styles.statCard}>
              <div className={styles.progressList}>
                {learningProgress.map((item) => (
                  <div key={item.name} className={styles.progressItem}>
                    <div className={styles.progressName}>
                      <span>{item.name}</span>
                    </div>
                    <Progress percent={item.percent} status="active" size="small" />
                  </div>
                ))}
              </div>
              <Divider className={styles.divider} />
              <Statistic
                title="平均完成度"
                value={Math.round((learningProgress.reduce((sum, item) => sum + item.percent, 0) / learningProgress.length) * 10) / 10}
                suffix="%"
                className="average-progress"
              />
            </Card>
          </Col>

          {/* 学习时长卡片 */}
          <Col xs={24} md={12} lg={6}>
            <Card title="学习时长" bordered={false} className={styles.statCard}>
              <div className={styles.studyTimeContainer}>
                <div className={styles.studyTimeItem}>
                  <Statistic
                    title="总学习时长"
                    value={studyTimeStats.total}
                    suffix="小时"
                  />
                </div>
                <div className={styles.studyTimeDetails}>
                  <div className={styles.studyTimeDetailItem}>
                    <Statistic title="本周" value={studyTimeStats.thisWeek} suffix="小时" />
                  </div>
                  <div className={styles.studyTimeDetailItem}>
                    <Statistic title="日均" value={studyTimeStats.averageDaily} suffix="小时" />
                  </div>
                </div>
                <CalendarOutlined className={styles.calendarIcon} />
              </div>
            </Card>
          </Col>
        </Row>

        {/* 课程标签筛选 */}
        <div className={styles.courseFilter}>
          <Typography.Title level={4} className={styles.courseTitle}>
            <BookOutlined className={styles.courseIcon} /> 课程列表
          </Typography.Title>
          <Space size="middle" className={styles.filterTags}>
            <Badge status="success" text="全部" />
            <Badge status="default" text="必修课" />
            <Badge status="default" text="选修课" />
            <Badge status="default" text="已学完" />
            <Badge status="default" text="未学习" />
          </Space>
        </div>

        {/* 课程展示区域 */}
        <Row gutter={[16, 16]} className={styles.coursesRow}>
          {courses.map((course) => (
            <Col key={course.id} xs={24} sm={12} md={8} lg={6}>
              <Card
                hoverable
                cover={<img alt={course.name} src={course.cover} className={styles.courseCover} />}
                actions={[
                  <Progress 
                    style={{ padding: 5 }}
                    key={`progress-${course.id}`} 
                    percent={course.progress} 
                    status={course.progress === 100 ? 'success' : 'active'} 
                  />
                ]}
                className={styles.courseCard}
              >
                <div className={styles.courseInfo}>
                  <Typography.Title level={5} className={styles.courseName}>
                    {course.name}
                  </Typography.Title>
                  <Tag
                    color={course.type === '必修课' ? '#f5222d' : '#1890ff'}
                  >
                    {course.type}
                  </Tag>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </PageContainer>
  );
};

export default Home;