import React from 'react';
import { Button, Flex, Space, Table, Tag } from 'antd';
// import '../../../../public/images'

interface Iprops {
    users: any,
    showModalUpdate: any,
    showModalDelete: any
}



// const data = [
//     {
//         key: '1',
//         name: 'John Brown',
//         age: 32,
//         address: 'New York No. 1 Lake Park',
//         tags: ['nice', 'developer'],
//     },
//     {
//         key: '2',
//         name: 'Jim Green',
//         age: 42,
//         address: 'London No. 1 Lake Park',
//         tags: ['loser'],
//     },
//     {
//         key: '3',
//         name: 'Joe Black',
//         age: 32,
//         address: 'Sydney No. 1 Lake Park',
//         tags: ['cool', 'teacher'],
//     },
// ];

const TableUserInAdmin: React.FC<Iprops> = ({ users, showModalUpdate, showModalDelete }) => {
    const columns = [
        // {
        //     title: 'Name',
        //     dataIndex: 'name',
        //     key: 'name',
        //     render: (text) => <a>{text}</a>,
        // ../../../../public/images/image 
        // },
        {
            title: 'Ảnh',
            dataIndex: 'image',
            key: 'image',
            render: (image: any) => (
                <img
                    src={`/images/${image}`}
                    alt="avatar"
                    style={{ width: 80, height: 80, objectFit: 'cover' }}
                />
            ),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Họ tên',
            dataIndex: 'fullname',
            key: 'fullname',
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'address',
            key: 'address',
        },
        {
            title: 'Thời gian tạo TK',
            dataIndex: 'timesaveinfor',
            key: 'timesaveinfor',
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
        //{record.id}
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: any) => (
                <Space size="middle">
                    <Button onClick={() => { showModalUpdate(record.id) }}>Cập nhật </Button>
                    <Button onClick={() => { showModalDelete(record.id) }} danger>Xóa</Button>
                </Space>
            ),
        },
    ];
    return (
        <div>
            <Table columns={columns} dataSource={users} pagination={false} />;
        </div>
    )
}

export default TableUserInAdmin;