import React, { useState } from "react";
import { Button, Card, Col, Form, Input, InputNumber, Modal, notification, Radio, Row } from "antd";
import TextArea from "antd/es/input/TextArea";
import { addRecordPatientAPI } from "@/axios/business.doctor.api";


interface Iprops {
    isModalOpenRecordPatien: any,
    setIsModalOpenRecordPatient: any
}
const ModalCreateRecordPatient: React.FC<Iprops> = ({ isModalOpenRecordPatien, setIsModalOpenRecordPatient }) => {

    const handleCancel = () => setIsModalOpenRecordPatient(false);
    const [form] = Form.useForm();

    const onFinish = async (values: any) => {
        // console.log("Dữ liệu bệnh án:", values);


        // axios.post("/api/medical-records", values)

        // hbac1: number, fastingglucose: number, postprandialglucose: any, outcome: boolean, userId: number, note: string


        // console.log("hbac1: ", hba1c, "fast: ", fastingglucose, "post: ", postprandialglucose, "out: ", outcome, "user: ", userId, "note: ", note)
        try {
            const hba1c = values.hba1c
            const fastingglucose = values.fastingglucose
            const postprandialglucose = values.postprandialglucose
            const outcome = values.outcome == 1 ? true : false
            const userId = +values.userId
            const note = values.note

            console.log("check id: ", userId)
            const rs = await addRecordPatientAPI(hba1c, fastingglucose, postprandialglucose, outcome, userId, note)
            notification.success({
                message: "Thao tác thành công",
                description: "Tạo bệnh án cho bệnh nhân thành công"
            })

            setIsModalOpenRecordPatient(false);
        } catch (error) {
            notification.error({
                message: "Thao tác thất bại",
                description: "Bệnh nhân không tồn tại trong hệ thống"
            })
        }




        // const rs = await
    };

    const options = [
        { label: 'Không bệnh', value: '0' },
        { label: 'Bệnh', value: '1' },
    ];

    return (

        <>
            {/* <Button type="primary" onClick={showModal}>
                Tạo bệnh án
            </Button> */}

            <Modal
                title="Phiếu Xét Nghiệm Đường Huyết"
                open={isModalOpenRecordPatien}
                onCancel={handleCancel}
                footer={null}
                width={900}
                destroyOnClose
            >
                <Card bordered={false}>
                    <Form form={form} layout="vertical" onFinish={onFinish}>
                        {/* ID bệnh nhân */}
                        <Form.Item
                            label="ID bệnh nhân"
                            name="userId"
                            rules={[{ required: true, message: "Vui lòng nhập ID bệnh nhân" }]}
                        >
                            <Input placeholder="Nhập ID bệnh nhân" />
                        </Form.Item>

                        <Row gutter={16}>
                            <Col span={6}>
                                <Form.Item
                                    label={
                                        <div>
                                            <div>HbA1c</div>
                                            <div>(%)</div>
                                        </div>
                                    }
                                    name="hba1c"
                                    rules={[{ required: true, message: "Nhập HbA1c" }]}
                                >
                                    <InputNumber min={0} step={0.1} style={{ width: "100%" }} />
                                </Form.Item>
                            </Col>

                            <Col span={6}>
                                <Form.Item
                                    label="Đường huyết lúc đói (mg/dL)"
                                    name="fastingglucose"
                                    rules={[{ required: true, message: "Nhập đường huyết lúc đói" }]}
                                >
                                    <InputNumber min={0} style={{ width: "100%" }} />
                                </Form.Item>
                            </Col>

                            <Col span={6}>
                                <Form.Item
                                    label="Đường huyết sau ăn (mg/dL)"
                                    name="postprandialglucose"
                                    rules={[{ required: true, message: "Nhập đường huyết sau ăn" }]}
                                >
                                    <InputNumber min={0} style={{ width: "100%" }} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item
                                    label="Kết luận"
                                    name="outcome"
                                    rules={[{ required: true, message: "Chọn kết luận" }]}
                                >
                                    <Radio.Group block options={options} />

                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item
                            label="Ghi chú"
                            name="note"
                            rules={[{ required: true, message: "Vui lòng nhập ghi chú cho bệnh nhân" }]}
                        >
                            <TextArea rows={4} />
                        </Form.Item>

                        <Form.Item style={{ textAlign: "right" }}>
                            <Button onClick={handleCancel} style={{ marginRight: 8 }}>
                                Hủy
                            </Button>
                            <Button type="primary" htmlType="submit">
                                Lưu bệnh án
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>
            </Modal>
        </>
    );
};

export default ModalCreateRecordPatient;
