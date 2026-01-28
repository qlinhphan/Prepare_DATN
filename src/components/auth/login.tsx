import React, { useState } from 'react';
import type { FormProps } from 'antd';
import { Button, Checkbox, Form, Input, notification, Spin } from 'antd';
import { loginAPI } from '@/axios/auth.api';
import { useNavigate } from 'react-router';
import { LoadingOutlined } from '@ant-design/icons';


type FieldType = {
    email?: string;
    password?: string;
    remember?: string;
};



const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
};

const Login: React.FC = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
        const email = values.email
        const password = values.password

        if (email && password) {
            setLoading(true)
            const rs = await loginAPI(email, password)
            const roleId = rs.data.data.payload.roleId

            setTimeout(() => {
                setLoading(false)

                if (roleId == 1) {
                    navigate('/')
                    notification.success({
                        message: "Thao tác thành công",
                        description: "Đăng nhập thành công"
                    })
                }
                else if (roleId == 2) {
                    navigate('/doctor')
                    notification.success({
                        message: "Thao tác thành công",
                        description: "Đăng nhập thành công"
                    })
                } else {
                    notification.error({
                        message: "Thao tác thất bại",
                        description: "Bạn không được phép đăng nhập"
                    })
                }



            }, 2500)

        } else {
            notification.warning({
                message: "Không thể đăng nhâp",
                description: "Điền email hoặc mật khẩu"
            })
        }
    };




    return (
        <div style={{ width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
                width: '600px', boxShadow: '5px 5px 5px grey', height: '600px',
                display: 'flex', justifyContent: 'center', alignItems: 'center'
            }}>
                <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} spinning={loading}>

                    <div style={{ width: '500px' }}>
                        <div>----- Đăng nhập -----</div>
                        <Form
                            name="basic"
                            labelCol={{ span: 8 }}
                            wrapperCol={{ span: 16 }}
                            style={{ maxWidth: 600, marginTop: '30px' }}
                            initialValues={{ remember: true }}
                            onFinish={onFinish}
                            onFinishFailed={onFinishFailed}
                            autoComplete="off"

                        >
                            <Form.Item<FieldType>
                                label="Email"
                                name="email"
                                rules={[{ required: true, message: 'Please input your username!' }]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item<FieldType>
                                label="Password"
                                name="password"
                                rules={[{ required: true, message: 'Please input your password!' }]}
                            >
                                <Input.Password />
                            </Form.Item>

                            <Form.Item label={null}>
                                <Button type="primary" htmlType="submit">
                                    Submit
                                </Button>
                            </Form.Item>

                            <div style={{ display: 'flex', flexDirection: 'row-reverse' }}>
                                <a>Đăng ký tài khoản</a>
                            </div>
                        </Form>
                    </div>
                </Spin>
            </div>
            <div style={{ backgroundColor: '', width: '700px', height: '600px' }}>
                <h2>Chào mừng bạn đến với hệ thống quản lý bệnh án</h2>
                <div style={{ marginTop: '69px', marginLeft: '17px' }}>
                    <div style={{ display: 'flex' }}>

                        <div className='right-child' style={{ backgroundColor: '', height: '129px', width: '100%' }}>
                            <div style={{ marginTop: '3px' }}>1. Bệnh viện ANTD cung cấp dịch vụ khám chữa bệnh an toàn, hiệu quả cao.</div>
                            <div style={{ marginTop: '3px' }}>2. Bệnh viện quy tụ đội ngũ bác sĩ kinh nghiệm, tận tâm với bệnh nhân.</div>
                            <div style={{ marginTop: '3px' }}>3. Hệ thống trang thiết bị y tế tiên tiến hỗ trợ chẩn đoán chính xác.</div>
                            <div style={{ marginTop: '3px' }}>4. Bệnh viện cung cấp dạng chuyên khoa, đáp ứng nhu cầu chăm sóc sức khỏe.</div>
                            <div style={{ marginTop: '3px' }}>5. ANTD luôn lấy người bệnh làm trung tâm, không ngừng nâng cao lượng dịch vụ.</div>
                            <div style={{ marginTop: '3px' }}>6. Bệnh viện ứng dụng công nghệ thông tin đại trong quản lý khám chữa bệnh.</div>
                        </div>

                        <div className='left-child'>
                            <div style={{
                                width: '100px', height: '100px', backgroundColor: 'pink', borderRadius: '50%',
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <p>Giới thiệu</p>
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex' }}>
                        <div className='left-child'>
                            <div style={{
                                width: '100px', height: '100px', backgroundColor: 'pink', borderRadius: '50%',
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <p>Chức năng</p>
                            </div>
                        </div>
                        <div className='right-child' style={{ backgroundColor: '', height: '129px', width: '100%' }}>
                            <div style={{ marginTop: '3px' }}>1. Hệ thống quản lý bệnh án giúp lưu trữ thông tin y tế bệnh nhân.</div>
                            <div style={{ marginTop: '3px' }}>2. Phần mềm cho phép bác sĩ tra cứu lịch sử khám chữa bệnh nhanh chóng.</div>
                            <div style={{ marginTop: '3px' }}>3. Hệ thống hỗ trợ quản lý đơn thuốc kết quả xét nghiệm và chẩn đoán.</div>
                            <div style={{ marginTop: '3px' }}>4. Dữ liệu bệnh án được bảo mật phân quyền truy cập rõ ràng cho từng.</div>
                            <div style={{ marginTop: '3px' }}>5. Hệ thống giúp bệnh viện tối ưu quy trình làm việc giảm sai sót nghiêm.</div>
                            <div style={{ marginTop: '3px' }}>6. Ứng dụng hệ thống hợp cho bệnh viện phòng khám và cơ sở y tế.</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex' }}>

                        <div className='right-child' style={{ backgroundColor: '', height: '129px', width: '100%' }}>
                            <div style={{ marginTop: '3px' }}>1. Thực hiện khám chữa bệnh đảm bảo chất lượng an toàn cho mọi người dân.</div>
                            <div style={{ marginTop: '3px' }}>2. Cung cấp dịch vụ y tế toàn diện đáp ứng nhu cầu địa phương nay.</div>
                            <div style={{ marginTop: '3px' }}>3. Tham gia đào tạo nghiên cứu khoa học nâng cao độ chuyên môn y tế.</div>
                            <div style={{ marginTop: '3px' }}>4. Ứng dụng công nghệ thông tin trong quản lý nâng cao hiệu quả hoạt động.</div>
                            <div style={{ marginTop: '3px' }}>5. Thực hiện quy định pháp luật đảm bảo quyền lợi nghĩa vụ người bệnh đủ.</div>
                            <div style={{ marginTop: '3px' }}>6. Phối hợp cơ quan y tế thực hiện phòng chống dịch bệnh hiệu quả cao.</div>
                        </div>

                        <div className='left-child'>
                            <div style={{
                                width: '100px', height: '100px', backgroundColor: 'pink', borderRadius: '50%',
                                display: 'flex', justifyContent: 'center', alignItems: 'center'
                            }}>
                                <p>Giới thiệu</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Login;