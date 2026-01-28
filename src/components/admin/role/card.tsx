import React from 'react';
import { Card, Col, Row } from 'antd';

const CardRole: React.FC = () => (
    <Row gutter={16}>

        <Col span={12}>
            <Card title="Admin" variant="borderless">
                Admin là người có quyền hạn lớn nhất trong hệ thống này, làm được hầu hết các chức năng có trong hệ thống
            </Card>
        </Col>
        <Col span={12}>
            <Card title="Doctor" variant="borderless">
                Doctor là người khám chữa bệnh cho bệnh nhân, có chức năng chính là chỉnh sửa hồ sơ bệnh án của bệnh nhân
            </Card>
        </Col>

    </Row>
);

export default CardRole;