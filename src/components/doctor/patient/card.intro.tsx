import React from 'react';
import { Card, Col, Row } from 'antd';

const CardIntroduce: React.FC = () => (
    <Row gutter={16}>
        <Col span={8} style={{ backgroundColor: '#ADD8E6' }}>
            <Card title="Hồ sơ bệnh nhân" variant="borderless" style={{ backgroundColor: '#A7F3D0' }}>
                <div>Lưu trữ thông tin cá nhân và tiền sử bệnh</div>
                <div>Dữ liệu được bảo mật và cập nhật liên tục</div>
            </Card>
        </Col>
        <Col span={8} >
            <Card title="Kết quả xét nghiệm" variant="borderless" style={{ backgroundColor: '#A7F3D0' }}>
                <div>Lưu trữ xét nghiệm tiểu đường</div>
                <div>Truy cập nhanh khi cần theo dõi bệnh</div>
            </Card>
        </Col>
        <Col span={8} style={{ backgroundColor: '#ADD8E6' }}>
            <Card title="Thông tin điều trị" variant="borderless" style={{ backgroundColor: '#A7F3D0' }}>
                <div>Theo dõi phác đồ và tiến triển bệnh</div>
                <div>Hỗ trợ chăm sóc bệnh nhân toàn diện</div>
            </Card>
        </Col>
    </Row>
);

export default CardIntroduce;