import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import { NavLink } from 'react-router';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
    {
        key: 'sub5',
        label: 'Dashboard',
        // icon: < />,
        children: [
            { key: '54', label: 'Thống kê cơ bản' }
        ],
    },
    {
        key: 'sub1',
        label: 'Thông tin người dùng & role',
        icon: <MailOutlined />,
        children: [
            {
                key: 'g1',
                label: 'Xem...',
                type: 'group',
                children: [
                    { key: '1', label: <NavLink to={'/'}>Danh sách người dùng</NavLink> },
                    { key: '2', label: <NavLink to={'/role'}>Danh sách role</NavLink> },
                ],
            },
        ],
    },
    {
        key: 'sub2',
        label: 'Quản lý bệnh án',
        icon: <AppstoreOutlined />,
        children: [
            { key: '5', label: 'Danh sách bệnh án' }
        ],
    },
    {
        type: 'divider',
    },
    {
        key: 'grp',
        label: 'Xem thêm',
        type: 'group',
        children: [
            { key: '13', label: <NavLink to={'/intro-app'}>Giới thiệu ứng dụng</NavLink> }
        ],
    },
];

const Sidebar: React.FC = () => {
    const onClick: MenuProps['onClick'] = (e) => {
        console.log('click ', e);
    };

    return (
        <Menu
            onClick={onClick}
            style={{ width: 256 }}
            defaultSelectedKeys={['1']}
            defaultOpenKeys={['sub1']}
            mode="inline"
            items={items}
        />
    );
};

export default Sidebar;