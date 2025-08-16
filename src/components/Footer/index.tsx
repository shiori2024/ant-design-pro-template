import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-components';
import React from 'react';

/**
 * 页脚组件
 * 展示系统版权信息、年份和相关链接
 */
const Footer: React.FC = () => {
  // 获取当前年份
  const currentYear = new Date().getFullYear();
  
  return (
    <DefaultFooter
      style={{
        background: 'none',
      }}
      links={[
        {
          key: 'CH',
          title: 'CH',
          href: 'https://www.baidu.com',
          blankTarget: true,
        },
        {
          key: 'github',
          title: <GithubOutlined />,
          href: 'https://github.com/ant-design/ant-design-pro',
          blankTarget: true,
        },
        {
          key: 'htl',
          title: 'HTL',
          href: 'https://shiori.fun',
          blankTarget: true,
        },
      ]}
      copyright={currentYear === 2025 ? `2025 内部培训系统. 保留所有权利.` : `2025-${currentYear} 内部培训系统. 保留所有权利.`}
    />
  );
};

export default Footer;