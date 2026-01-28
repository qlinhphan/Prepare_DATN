import React, { useState } from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined, SlackOutlined, UserOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
    {
        label: 'ANTD HOSPITAL',
        key: 'mail',
        icon: <SlackOutlined />,
    },
    {
        label: 'Xin chào, ...',
        key: 'app',
        icon: <UserOutlined />,
        disabled: true,
    }
];

const Header: React.FC = () => {
    const [current, setCurrent] = useState('');

    const onClick: MenuProps['onClick'] = (e) => {
        console.log('click ', e);
        setCurrent(e.key);
    };

    return <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} />;
};

export default Header;