import React, { useEffect, useState } from 'react';
import { Button, Form, Input, InputNumber, Modal, Select, Upload } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { PlusOutlined } from '@ant-design/icons';
import { addUserAPI, updateUserByIdAPI } from '@/axios/user.api';
import { notification } from 'antd';



interface Props {
    isModalOpenUpdate: any,
    setIsModalOpenUpdate: any,
    showModalUpdate: any,
    dataToUpdate: any,
    findAllUsers: any
}

const ModalUpdateUser: React.FC<Props> = ({ isModalOpenUpdate, setIsModalOpenUpdate, showModalUpdate, dataToUpdate, findAllUsers }) => {

    const [form] = useForm()


    const handleOk = () => {
        setIsModalOpenUpdate(false);
        form.submit()
    };

    const normFile = (e: any) => {
        if (Array.isArray(e)) {
            console.log(e)
        }
        return e?.fileList;
    };

    const handleCancel = () => {
        setIsModalOpenUpdate(false);
    };

    const onFinish = async (values: any) => {
        // console.log("check update: ", values)
        const id = values.id
        const fullname = values.fullname
        const birthday = values.birthday
        const address = values.address
        const roleId = values.role
        const email = values.email
        const password = values.password
        // console.log("check update: ", id, fullname, birthday, address, roleId, email, password)
        const rs = await updateUserByIdAPI(id, fullname, birthday, address, roleId, email, password)
        notification.success({
            message: "Thao tác thành công",
            description: "Cập nhật người dùng thành công"
        })
        findAllUsers()


    };

    const onFinishFailed = (errorInfo: any) => {
        console.log('Failed:', errorInfo);
    };

    useEffect(() => {
        // console.log('before: ', dataToUpdate)
        form.setFieldValue('fullname', dataToUpdate.fullname)
        form.setFieldValue('birthday', dataToUpdate.birthday)
        form.setFieldValue('address', dataToUpdate.address)
        form.setFieldValue('email', dataToUpdate.email)
        form.setFieldValue('password', dataToUpdate.password)
        form.setFieldValue('role', dataToUpdate.roleId)
        form.setFieldValue('id', dataToUpdate.id)
        // console.log("check role: ", dataToUpdate.roleId)
    }, [dataToUpdate])


    // get current role
    const getRoleCurrent = (roleName: any) => {
        if (dataToUpdate.roleId === 1) return "admin"
        if (dataToUpdate.roleId === 2) return "doctor"
        if (dataToUpdate.roleId === 3) return "patient"
        return 'unk'
    }

    return (
        <>
            {/* <Button type="primary" onClick={showModal}>
                Open Modal
            </Button> */}
            <Modal
                title="Thêm mới một người dùng"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpenUpdate}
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
                        label="Id"
                        name="id"
                        // rules={[{ required: true, message: 'Please input your username!' }]}
                        hidden
                    >
                        <Input />
                    </Form.Item>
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
                    // rules={[{ required: true, message: 'Please select gender!' }]}
                    >
                        <Select
                            placeholder="select your gender"
                            options={[
                                { label: 'admin', value: 1 },
                                { label: 'doctor', value: 2 },
                                { label: 'patient', value: 3 }
                            ]}
                        />
                        <div>role hiện tại: <span style={{ backgroundColor: 'red' }}>


                            {getRoleCurrent(dataToUpdate.roleId)}

                        </span></div>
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


                    {/* <Form.Item label="Upload" valuePropName="fileList" getValueFromEvent={normFile} name='file'>
                        <Upload action="http://localhost:3030/users" listType="picture-card" beforeUpload={() => false} >
                            <button
                                style={{ color: 'inherit', cursor: 'inherit', border: 0, background: 'none' }}
                                type="button"
                            >
                                <PlusOutlined />
                                <div style={{ marginTop: 8 }}>Upload</div>
                            </button>
                        </Upload>
                    </Form.Item> */}
                </Form>
            </Modal >
        </>
    );
};

export default ModalUpdateUser;