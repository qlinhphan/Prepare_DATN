import React, { useState } from 'react';
import { Button, Form, Input, InputNumber, Modal, Select, Upload } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { PlusOutlined } from '@ant-design/icons';
import { addUserAPI } from '@/axios/user.api';
import { notification } from 'antd';


interface Props {
    setIsModalOpen: any,
    isModalOpen: any,
    findAllUsers: any
}

const ModalCreateUser: React.FC<Props> = ({ setIsModalOpen, isModalOpen, findAllUsers }) => {

    const [form] = useForm()


    const handleOk = () => {
        setIsModalOpen(false);
        form.submit()
    };

    const normFile = (e: any) => {
        if (Array.isArray(e)) {
            console.log(e)
        }
        return e?.fileList;
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const onFinish = async (values: any) => {
        console.log('Successsdasd:', values);
        const fullname = values.fullname
        const birthday = values.birthday
        const address = values.address
        const roleId = values.role
        const file = values.file[0].originFileObj
        const email = values.email
        const password = values.password

        // console.log('check: ', fullname, birthday, address, roleId, file)
        const rs = await addUserAPI(fullname, birthday, address, roleId, file, email, password)
        notification.success({
            message: "Thao tác thành công",
            description: "Thêm mới người dùng hoàn tất"
        })
        findAllUsers()

    };

    const onFinishFailed = (errorInfo: any) => {
        console.log('Failed:', errorInfo);
    };

    return (
        <>
            {/* <Button type="primary" onClick={showModal}>
                Open Modal
            </Button> */}
            <Modal
                title="Thêm mới một người dùng"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                width={'860px'}
            >
                <Form
                    name="basic"
                    labelCol={{ span: 8 }}
                    wrapperCol={{ span: 16 }}
                    style={{ maxWidth: 600 }}
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                    form={form}
                >
                    <Form.Item
                        label="Họ tên"
                        name="fullname"
                        rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Năm sinh"
                        name="birthday"
                        rules={[{ required: true, message: 'Please input your birthday!' }]}
                    >
                        <InputNumber min={1} max={3000} />
                    </Form.Item>

                    <Form.Item
                        label="Địa chỉ"
                        name="address"
                        rules={[{ required: true, message: 'Please input your address!' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="role"
                        label="Chọn role"
                        rules={[{ required: true, message: 'Please select gender!' }]}
                    >
                        <Select
                            placeholder="select your gender"
                            // defaultValue={'male'}
                            options={[
                                { label: 'admin', value: 1 },
                                { label: 'doctor', value: 2 },
                                { label: 'patient', value: 3 }
                            ]}
                        />
                    </Form.Item>


                    <Form.Item
                        name="email"
                        label="Chọn email"
                    // rules={[{ required: true, message: 'Please select gender!' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label="Điền mật khẩu"
                    // rules={[{ required: true, message: 'Please select gender!' }]}
                    >
                        <Input />
                    </Form.Item>


                    <Form.Item label="Upload" valuePropName="fileList" getValueFromEvent={normFile} name='file'>
                        <Upload action="http://localhost:3030/users" listType="picture-card" beforeUpload={() => false} >
                            <button
                                style={{ color: 'inherit', cursor: 'inherit', border: 0, background: 'none' }}
                                type="button"
                            >
                                <PlusOutlined />
                                <div style={{ marginTop: 8 }}>Upload</div>
                            </button>
                        </Upload>
                    </Form.Item>
                </Form>
            </Modal >
        </>
    );
};

export default ModalCreateUser;