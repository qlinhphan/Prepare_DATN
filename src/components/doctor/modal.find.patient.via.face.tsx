import React, { useState } from 'react';
import { Button, Form, Modal, notification, Upload } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useForm } from 'antd/es/form/Form';
import { findPatientViaFace } from '@/axios/business.doctor.api';
import { useDispatch, useSelector } from 'react-redux';
import { Spin } from 'antd';


interface Iprops {
    isModalOpen: any,
    setIsModalOpen: any
}

const ModalFindPatientViaFace: React.FC<Iprops> = ({ isModalOpen, setIsModalOpen }) => {

    const [form] = useForm()
    const dispatch = useDispatch()

    // thanh loading
    const [loading, setLoading] = useState(false)


    const handleOk = () => {
        // setIsModalOpen(false);
        form.submit()
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const normFile = (e: any) => {
        if (Array.isArray(e)) {
            console.log(e)
        }
        return e?.fileList;
    };

    const onFinish = async (values: any) => {
        try {
            const files = values.file[0].originFileObj

            setLoading(true)

            const rs = await findPatientViaFace(files)

            dispatch({ type: 'search-patient-by-img', payload: rs.data })

            const roleIds = rs.data.user_found.roleId
            if (roleIds == 1 || roleIds == 2) {
                setTimeout(() => {
                    setLoading(false)

                    notification.error({
                        message: "Đây là thông tin bảo mật",
                        description: "Bạn không thể xem thông tin của người này"
                    })
                }, 2500)

                return;
            } else {
                setTimeout(() => {
                    setLoading(false)

                    setIsModalOpenSearchViaFace(true)
                }, 3500)
            }




        } catch (error) {
            setTimeout(() => {
                setLoading(false)

                notification.error({
                    message: "Không tìm thấy bệnh nhân",
                    description: "Bệnh nhân này có thể chưa được đăng ký trong hệ thống"
                })
            }, 2500)


        }
    };





    // ket qya tim kiem bang khuon mat
    const [isModalOpenSearchViaFace, setIsModalOpenSearchViaFace] = useState(false);

    const handleOkSearchViaFace = () => {
        setIsModalOpenSearchViaFace(false);
    };

    const handleCancelSearchViaFace = () => {
        setIsModalOpenSearchViaFace(false);
    };

    const patient = useSelector((state: any) => state.patientSearchByImg.dataPatientViaImg.user)
    const diabetes = useSelector((state: any) => state.patientSearchByImg.dataPatientViaImg.diabetes)

    return (
        <>
            {/* <Button type="primary" onClick={showModal} >
                Open Modal
            </Button> */}
            < Modal
                title="Tìm kiếm bằng hình ảnh"
                closable={{ 'aria-label': 'Custom Close Button' }
                }
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Form
                    name="Tìm kiếm bằng hình ảnh"
                    labelCol={{ span: 8 }}
                    wrapperCol={{ span: 16 }}
                    style={{ maxWidth: 600 }}
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    autoComplete="off"
                    form={form}
                >
                    <Form.Item label="Chọn ảnh bệnh nhân" valuePropName="fileList" getValueFromEvent={normFile} name='file'>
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


                <Spin spinning={loading}>
                    <div>
                        <Modal
                            title="Thông tin chi tiết - Tìm kiếm theo khuôn mặt"
                            closable={{ 'aria-label': 'Custom Close Button' }}
                            open={isModalOpenSearchViaFace}
                            onOk={handleOkSearchViaFace}
                            onCancel={handleCancelSearchViaFace}
                            width={1100}
                        >
                            <div className="container">
                                <h2>THÔNG TIN BỆNH NHÂN</h2>

                                {/* Thông tin bệnh nhân */}
                                <div className="info-grid">

                                    <label>Mã bệnh nhân:</label>
                                    <input value={patient.id} readOnly />

                                    <label>Email:</label>
                                    <input value={patient.email} readOnly />

                                    <label>Họ tên:</label>
                                    <input value={patient.fullname} readOnly />

                                    <label>Địa chỉ:</label>
                                    <input value={patient.address} readOnly />

                                    <label>Năm sinh:</label>
                                    <input value={patient.birthday} readOnly />
                                </div>

                                {/* Bảng xét nghiệm */}
                                <h3>Chỉ số xét nghiệm</h3>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Lần khám</th>
                                            <th>HbA1c (%)</th>
                                            <th>Fasting Glucose</th>
                                            <th>Postprandial Glucose</th>
                                            <th>Outcome</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {diabetes !== null &&
                                            diabetes?.map((x: any) => {
                                                return (
                                                    <tr>
                                                        <td>{(x as any).time}</td>
                                                        <td>{(x as any).hbac1}</td>
                                                        <td>{(x as any).fastingglucose}</td>
                                                        <td>{(x as any).postprandialglucose}</td>
                                                        <td>{(x as any).outcome == true ? <div style={{ backgroundColor: 'red', color: 'wheat' }}>Bệnh</div> : <div style={{ backgroundColor: 'green', color: 'wheat' }}>Không bệnh</div>}</td>
                                                    </tr>
                                                )
                                            })
                                        }
                                        <div><span style={{ color: 'red' }}>*</span>Nếu kết quả là bệnh thì bạn nên cân nhắc khám lại</div>
                                    </tbody>
                                </table>
                            </div>

                        </Modal>
                    </div>
                </Spin>

            </Modal>
        </>
    );
};

export default ModalFindPatientViaFace;