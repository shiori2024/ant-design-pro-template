import { MoonOutlined, SunOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { SelectLang as UmiSelectLang } from '@umijs/max';
import { Switch } from 'antd';
import React from 'react';

export type SiderTheme = 'realDark' | 'light';


export const SelectLang = () => {
  return (
    <UmiSelectLang
      style={{
        padding: 4,
      }}
    />
  );
};

/**
 * 主题切换组件
 * @param props - 包含主题和切换函数的属性
 */
export const ThemeSwitch = ({ theme, onChange }: { theme: SiderTheme; onChange: (theme: SiderTheme) => void }) => {
  return (
    <div style={{ margin: '0 16px' }}>
      <Switch
        checked={theme === 'realDark'}
        checkedChildren={<MoonOutlined />}
        unCheckedChildren={<SunOutlined />}
        onChange={(checked) => onChange(checked ? 'realDark' : 'light')}
        size="small"
      />
    </div>
  );
};

export const Question = () => {
  return (
    <div
      style={{
        display: 'flex',
        height: 26,
      }}
      onClick={() => {
        window.open('https://pro.ant.design/docs/getting-started');
      }}
    >
      <QuestionCircleOutlined />
    </div>
  );
};
