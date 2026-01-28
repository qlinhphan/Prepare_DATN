import React from 'react';
import { Button, Flex, Space, Table, Tag } from 'antd';
import type { TableProps } from 'antd';


interface Iprops {
    allPatients: any,
    showModal: any
}

const TablePatient: React.FC<Iprops> = ({ allPatients, showModal }) => {
    const columns = [
        {
            title: 'Mã bệnh nhân',
            dataIndex: 'id',
            key: 'fullname',
            render: (text: any) => <a>{text}</a>,
        },
        {
            title: 'Email bệnh nhân',
            dataIndex: 'email',
            key: 'email',
            render: (text: any) => <a>{text}</a>,
        },
        {
            title: 'Họ & tên',
            dataIndex: 'fullname',
            key: 'fullname',
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'address',
            key: 'address',
        },
        {
            title: 'Năm sinh',
            dataIndex: 'birthday',
            key: 'birthday',
        },
        // {
        //     title: 'Tags',
        //     key: 'tags',
        //     dataIndex: 'tags',
        //     render: (_, { tags }) => (
        //         <Flex gap="small" align="center" wrap>
        //             {tags.map((tag) => {
        //                 let color = tag.length > 5 ? 'geekblue' : 'green';
        //                 if (tag === 'loser') {
        //                     color = 'volcano';
        //                 }
        //                 return (
        //                     <Tag color={color} key={tag}>
        //                         {tag.toUpperCase()}
        //                     </Tag>
        //                 );
        //             })}
        //         </Flex>
        //     ),
        // },

        //{record.name}
        {
            title: 'Xem bệnh án',
            key: 'action',
            render: (_: any, record: any) => (
                <Space size="middle">
                    <Button onClick={() => { showModal(record.id) }}>Xem...</Button>
                    {/* <a>Delete</a> */}
                </Space>
            ),
        },
    ];
    return (
        <Table columns={columns} dataSource={allPatients} />
    )
}

export default TablePatient;