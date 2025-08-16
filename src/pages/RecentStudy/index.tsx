import React, { useState, useEffect } from 'react';
import {
  Card,
  List,
  Avatar,
  Progress,
  Statistic,
  Row,
  Col,
  Button,
  Tag,
  message,
  Spin,
}
from 'antd';
import {
  ClockCircleOutlined,
  BookOutlined,
  StarOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  PlayCircleOutlined,
  AlertOutlined,
} from '@ant-design/icons';
import {
  Line
} from '@ant-design/charts';
import './index.less';

/**
 * 章节信息接口
 */
interface Chapter {
  id: number;
  title: string;
  completed: boolean;
}

/**
 * 课程信息接口
 */
interface Course {
  id: number;
  title: string;
  cover: string;
  progress: number;
  lastStudyTime: string;
  totalDuration: number;
  currentDuration: number;
  chapters: Chapter[];
}

/**
 * 推荐课程接口
 */
interface RecommendedCourse {
  id: number;
  title: string;
  cover: string;
  rating: number;
  students: number;
  category: string;
}

/**
 * 学习统计数据接口
 */
interface LearningStats {
  totalCourses: number;
  completedCourses: number;
  totalDuration: number;
  weeklyData: { name: string; duration: number; }[];
  learningDays: number;
}

/**
 * 格式化时间显示
 * @param minutes 分钟数
 * @returns 格式化后的时间字符串
 */
const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}小时${mins}分钟`;
};

/**
 * 学习统计卡片组件
 */
const LearningStatsCard: React.FC<{
  title: string;
  value: string | number;
  prefix: React.ReactNode;
  valueStyle?: React.CSSProperties;
}> = ({ title, value, prefix, valueStyle }) => (
  <Card hoverable className="stats-card">
    <Statistic
      title={title}
      value={value}
      prefix={prefix}
      valueStyle={valueStyle}
    />
  </Card>
);

/**
 * 课程章节标签组件
 */
const ChapterTag: React.FC<{ chapter: Chapter }> = ({ chapter }) => (
  <Tag
    icon={chapter.completed ? <CheckCircleOutlined size={12} /> : null}
    color={chapter.completed ? 'success' : 'default'}
    className="chapter-tag"
  >
    {chapter.title}
  </Tag>
);

/**
 * 推荐课程卡片组件
 */
const RecommendedCourseCard: React.FC<{ course: RecommendedCourse }> = ({ course }) => (
  <Card hoverable className="recommended-course-card">
    <div className="course-cover-container">
      <img src={course.cover} alt={course.title} className="course-cover" />
    </div>
    <div className="course-info">
      <Tag className="course-category">{course.category}</Tag>
      <h3 className="course-title">{course.title}</h3>
      <div className="course-meta">
        <div className="course-rating">
          <StarOutlined size={16} className="rating-icon" />
          <span>{course.rating}</span>
        </div>
        <span className="course-students">{course.students}人已学习</span>
      </div>
      <Button
        type="primary"
        className="view-detail-btn"
        size="small"
        block
        onClick={() => message.success(`查看课程: ${course.title}`)}
      >
        查看详情
      </Button>
    </div>
  </Card>
);

/**
 * 最近学习页面组件
 * 展示用户最近学习记录、学习进度和推荐课程
 */
export default function RecentStudy() {
  // 状态管理
  const [recentCourses, setRecentCourses] = useState<Course[]>([]);
  const [learningStats, setLearningStats] = useState<LearningStats>({
    totalCourses: 0,
    completedCourses: 0,
    totalDuration: 0,
    weeklyData: [],
    learningDays: 0,
  });
  const [recommendedCourses, setRecommendedCourses] = useState<RecommendedCourse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * 获取学习数据
   * 在实际项目中，应从API获取
   */
  const fetchLearningData = async () => {
    try {
      setLoading(true);
      setError(null);

      // 模拟API请求延迟
    //   await new Promise(resolve => setTimeout(resolve, 1000));

      // 最近学习课程数据
      const mockRecentCourses: Course[] = [
        {
          id: 1,
          title: 'React Hooks 实战教程',
          cover: 'https://gw.alipayobjects.com/zos/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
          progress: 75,
          lastStudyTime: '2023-06-15 19:30',
          totalDuration: 120,
          currentDuration: 90,
          chapters: [
            { id: 1, title: 'Hooks基础', completed: true },
            { id: 2, title: '状态管理', completed: true },
            { id: 3, title: '副作用处理', completed: false },
            { id: 4, title: '自定义Hooks', completed: false },
          ],
        },
        {
          id: 2,
          title: 'TypeScript 进阶',
          cover: 'https://gw.alipayobjects.com/zos/rmsportal/mqaQswcyDLcXyDKnZfES.png',
          progress: 40,
          lastStudyTime: '2023-06-14 14:15',
          totalDuration: 180,
          currentDuration: 72,
          chapters: [
            { id: 1, title: '高级类型', completed: true },
            { id: 2, title: '泛型编程', completed: true },
            { id: 3, title: '装饰器', completed: false },
            { id: 4, title: '类型声明', completed: false },
          ],
        },
        {
          id: 3,
          title: '微前端架构实践',
          cover: 'https://gw.alipayobjects.com/zos/rmsportal/udxAbMEhpwthVVcjLXik.png',
          progress: 25,
          lastStudyTime: '2023-06-10 16:45',
          totalDuration: 240,
          currentDuration: 60,
          chapters: [
            { id: 1, title: '微前端概念', completed: true },
            { id: 2, title: 'qiankun框架', completed: false },
            { id: 3, title: '应用集成', completed: false },
            { id: 4, title: '性能优化', completed: false },
          ],
        },
      ];

      // 学习统计数据
      const mockLearningStats: LearningStats = {
        totalCourses: 8,
        completedCourses: 3,
        totalDuration: 450,
        weeklyData: [
          { name: '周一', duration: 30 },
          { name: '周二', duration: 60 },
          { name: '周三', duration: 45 },
          { name: '周四', duration: 90 },
          { name: '周五', duration: 120 },
          { name: '周六', duration: 45 },
          { name: '周日', duration: 60 },
        ],
        learningDays: 5,
      };

      // 推荐课程数据
      const mockRecommendedCourses: RecommendedCourse[] = [
        {
          id: 101,
          title: 'React性能优化指南',
          cover: 'https://gw.alipayobjects.com/zos/rmsportal/fcHMVNCjPOsbUGdEduuv.png',
          rating: 4.8,
          students: 1200,
          category: '前端开发',
        },
        {
          id: 102,
          title: 'Node.js后端开发',
          cover: 'https://gw.alipayobjects.com/zos/rmsportal/dURIMkkrRFpPgTuzkwnB.png',
          rating: 4.7,
          students: 980,
          category: '后端开发',
        },
        {
          id: 103,
          title: 'UI/UX设计原则',
          cover: 'https://gw.alipayobjects.com/zos/rmsportal/sfjbOqnsXXJgNCjCzDBL.png',
          rating: 4.9,
          students: 1500,
          category: '设计',
        },
      ];

      setRecentCourses(mockRecentCourses);
      setLearningStats(mockLearningStats);
      setRecommendedCourses(mockRecommendedCourses);
    } catch (err) {
      setError('获取学习数据失败，请稍后重试');
      console.error('Failed to fetch learning data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLearningData();
  }, []);

  /**
   * 继续学习处理函数
   * @param course 课程对象
   */
//   const handleContinueStudy = (course: Course) => {
//     message.success(`开始学习: ${course.title}`);
//     // 在实际项目中，这里应该跳转到课程学习页面
//   };

  if (error) {
    return (
      <div className="error-container">
        <AlertOutlined className="error-icon" />
        <p className="error-message">{error}</p>
        <Button onClick={fetchLearningData}>重试</Button>
      </div>
    );
  }

  return (
    <div className="recent-study-container">
      <div className="page-header">
        <h1 className="page-title">
          <BookOutlined className="title-icon" /> 最近学习
        </h1>
        <p className="page-description">继续您的学习旅程，查看学习进度和历史记录</p>
      </div>

      {/* 学习统计卡片 */}
      <Row gutter={[16, 16]} className="stats-row">
        <Col xs={24} sm={12} lg={6}>
          <LearningStatsCard
            title="总课程数"
            value={learningStats.totalCourses}
            prefix={<BookOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <LearningStatsCard
            title="已完成课程"
            value={learningStats.completedCourses}
            prefix={<CheckCircleOutlined />}
            valueStyle={{ color: '#52C41A' }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <LearningStatsCard
            title="学习总时长"
            value={formatDuration(learningStats.totalDuration)}
            prefix={<ClockCircleOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <LearningStatsCard
            title="学习天数"
            value={learningStats.learningDays}
            prefix={<CalendarOutlined />}
          />
        </Col>
      </Row>

      {/* 学习趋势图表 */}
      <Card className="trend-card">
        <div className="card-header">
          <h2 className="card-title">学习趋势</h2>
          <Tag className="time-range-tag">最近7天</Tag>
        </div>
        <div className="chart-container">
          <Line 
            data={learningStats.weeklyData}
            xField="name"
            yField="duration"
            smooth={true}
            point={{ size: 6, shape: 'circle' }}
            style={{ height: 300 }}
          />
        </div>
      </Card>

      {/* 最近学习课程列表 */}
      <div className="recent-courses-section">
        <div className="section-header">
          <h2 className="section-title">最近学习课程</h2>
          <Button type="text" className="view-all-btn">查看全部</Button>
        </div>

        <Spin spinning={loading} className="loading-spinner">
          <List
            dataSource={recentCourses}
            itemLayout="vertical"
            renderItem={(course) => (
              <List.Item
                key={course.id}
                className="course-item"
                // actions={[
                //   <Button
                //     type="primary"
                //     icon={<PlayCircleOutlined />}
                //     onClick={() => handleContinueStudy(course)}
                //     size="small"
                //     className="continue-btn"
                //   >
                //     继续学习
                //   </Button>
                // ]}
              >
                <List.Item.Meta
                  avatar={<Avatar src={course.cover} shape="square" size={80} className="course-avatar" />}
                  title={
                    <div className="course-title-container">
                      <span className="course-title-text">{course.title}</span>
                      <span className="last-study-time">最近学习: {course.lastStudyTime}</span>
                    </div>
                  }
                  description={
                    <div className="course-progress">
                      <Progress percent={course.progress} size="small" status="active" />
                      <div className="progress-info">
                        <span className="duration-info">{formatDuration(course.currentDuration)} / {formatDuration(course.totalDuration)}</span>
                        <span className="progress-percent">{course.progress}% 完成</span>
                      </div>
                    </div>
                  }
                />
                <div className="chapters-section">
                  <div className="chapters-label">章节进度:</div>
                  <div className="chapters-container">
                    {course.chapters.map((chapter) => (
                      <ChapterTag key={chapter.id} chapter={chapter} />
                    ))}
                  </div>
                </div>
              </List.Item>
            )}
          />
        </Spin>
      </div>

      {/* 推荐课程 */}
      <div className="recommended-courses-section">
        <div className="section-header">
          <h2 className="section-title">为您推荐</h2>
          <Button type="text" className="refresh-btn">换一批</Button>
        </div>

        <Row gutter={[16, 16]} className="recommended-courses-row">
          {recommendedCourses.map((course) => (
            <Col xs={24} sm={12} md={8} key={course.id}>
              <RecommendedCourseCard course={course} />
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}