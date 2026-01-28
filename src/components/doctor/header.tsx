import { MoreOutlined } from '@ant-design/icons';
import { Button, Dropdown, Row, Tag, Typography } from 'antd';
import React from 'react';
import { PageHeader } from "@ant-design/pro-components";
import { NavLink, useNavigate } from 'react-router';
const { Paragraph } = Typography;

const items = [
    {
        key: '1',
        label: (
            <a target="_blank" rel="noopener noreferrer" href="http://www.alipay.com/">
                Click vào đây để đọc giới thiệu
            </a>
        ),
    }
];

const DropdownMenu = () => (
    <Dropdown key="more" menu={{ items }} placement="bottomRight">
        <Button type="text" icon={<MoreOutlined style={{ fontSize: 20 }} />} />
    </Dropdown>
);

const IconLink = ({ src, text }: { src: string; text: string }) => (
    <a className="example-link">
        <img className="example-link-icon" src={src} alt={text} />
        {text}
    </a>
);



const Content: React.FC<{ children: React.ReactNode; extraContent: React.ReactNode }> = ({
    children,
    extraContent,
}) => (
    <Row>
        <div style={{ flex: 1 }}>{children}</div>
        <div className="image">{extraContent}</div>
    </Row>
);

interface Iprops {
    showModal: any,
    showModalRecordPatient: any,
    showModalCamera: any
}

const HeaderDoctor: React.FC<Iprops> = ({ showModal, showModalRecordPatient, showModalCamera }) => {
    const content = (
        <>
            <Paragraph>
                Trang này cho phép bác sĩ cập nhật và quản lý thông tin bệnh án của bệnh nhân.
            </Paragraph>
            <Paragraph>
                Hệ thống hỗ trợ theo dõi quá trình điều trị, kết quả xét nghiệm và diễn tiến bệnh một cách hiệu quả.
            </Paragraph>
            <div>
                {/* onClick={() => { findPatientViaFace() }} */}
                <Button style={{ marginRight: '30px' }} onClick={() => { showModal() }}>
                    <IconLink
                        src="https://gw.alipayobjects.com/zos/rmsportal/MjEImQtenlyueSmVEfUD.svg"
                        // src=""
                        text="Bạn có thể tìm bệnh án nhanh hơn dựa vào khuôn mặt"
                    />
                </Button>

                <Button style={{ marginRight: '30px' }} onClick={() => { showModalCamera() }}>
                    <IconLink
                        src="https://gw.alipayobjects.com/zos/rmsportal/MjEImQtenlyueSmVEfUD.svg"
                        // src=""
                        text="Bạn có thể tìm bệnh án nhanh hơn dựa vào camera"
                    />
                </Button>

                {/* <IconLink
                src="https://gw.alipayobjects.com/zos/rmsportal/NbuDUAuBlIApFuDvWiND.svg"
                text=" Product Info"
            /> */}
                <Button onClick={() => { showModalRecordPatient() }}>
                    <IconLink
                        src="https://gw.alipayobjects.com/zos/rmsportal/ohOEPSYdDTNnyMbGuyLb.svg"
                        text="Thêm bệnh án"
                    />
                </Button>
            </div>
        </>
    );

    const navigate = useNavigate()

    // cap nhat thong tin bac si
    const moveToUpdateInfor = () => {
        navigate('/doctor/update')
    }
    return (
        <>

            < PageHeader
                title="ANTD HOSPITAL"
                className="site-page-header"
                subTitle="Đây là trang cập nhật bệnh án dành cho bác sĩ"
                tags={< Tag color="blue" > Running</Tag >}
                extra={
                    [
                        <Button key="3"><NavLink to={'/doctor'}>Bệnh án</NavLink></Button>,
                        <Button key="2" onClick={() => { moveToUpdateInfor() }}>Cài đặt</Button>,
                        // <Button key="1" type="primary">
                        //     Đăng xuất
                        // </Button>,
                        <DropdownMenu key="more" />,
                    ]}
                avatar={{ src: 'https://avatars1.githubusercontent.com/u/8186664?s=460&v=4' }}
                style={{ backgroundColor: '#EAF4FF' }}
            // breadcrumb={{ routes }}
            >
                <Content
                    extraContent={
                        <img
                            src="https://gw.alipayobjects.com/zos/antfincdn/K%24NnlsB%26hz/pageHeader.svg"
                            alt="content"
                            width="100%"
                        />
                    }
                >
                    {content}
                </Content>
            </PageHeader >
        </>
    )

};

export default HeaderDoctor;