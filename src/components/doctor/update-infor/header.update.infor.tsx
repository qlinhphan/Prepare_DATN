import React, { useState } from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined, RollbackOutlined, EditOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Menu } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
    {
        label: 'Quay lại trang bệnh án',
        key: 'return patient',
        icon: <RollbackOutlined />,
    },
    {
        label: 'Cập nhật thông tin',
        key: 'edit',
        icon: < EditOutlined />,
    },

    // {
    //     label: 'Navigation Three - Submenu',
    //     key: 'SubMenu',
    //     icon: <SettingOutlined />,
    //     children: [
    //         {
    //             type: 'group',
    //             label: 'Item 1',
    //             children: [
    //                 { label: 'Option 1', key: 'setting:1' },
    //                 { label: 'Option 2', key: 'setting:2' },
    //             ],
    //         },
    //         {
    //             type: 'group',
    //             label: 'Item 2',
    //             children: [
    //                 { label: 'Option 3', key: 'setting:3' },
    //                 { label: 'Option 4', key: 'setting:4' },
    //             ],
    //         },
    //     ],
    // },
    // {
    //     key: 'alipay',
    //     label: (
    //         <a href="https://ant.design" target="_blank" rel="noopener noreferrer">
    //             Navigation Four - Link
    //         </a>
    //     ),
    // },
];

const HeaderUpdateInfor: React.FC = () => {
    const [current, setCurrent] = useState('edit');

    const onClick: MenuProps['onClick'] = (e) => {
        console.log('click ', e);
        setCurrent(e.key);
    };

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'absolute', zIndex: 3, width: '100%' }}>
                <div style={{ width: '100%', position: 'relative' }}>
                    <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} style={{ width: '100%', position: 'absolute', zIndex: '5' }} />
                    <div style={{ position: 'absolute', zIndex: '6', right: 0, marginTop: '7px' }}>
                        <Button danger>Đăng xuất</Button>
                    </div>
                </div>
            </div>

            <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'absolute', zIndex: 2 }} >
                <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', zIndex: 1 }}>
                        <video autoPlay loop muted style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
                            <source src='../../../../public/video/277642_medium.mp4' type="video/mp4"></source>
                        </video>
                    </div>
                    <div style={{ width: '1290px', height: '550px', position: 'absolute', zIndex: 2 }}>
                        <div style={{ width: '1290px', height: '550px', backgroundColor: 'red', marginLeft: '120px', marginTop: '110px', display: 'flex' }}>
                            <div className='left' style={{ width: '45%', height: '45%', backgroundColor: 'yellow' }}>

                            </div>
                            <div className='right' style={{ width: '45%', height: '45%', backgroundColor: 'yellow' }}></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
};

export default HeaderUpdateInfor;