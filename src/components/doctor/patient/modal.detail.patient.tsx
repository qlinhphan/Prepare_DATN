import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'antd';
import DetailPatient from './detail.patient';

interface Iprops {
    isModalOpen: any,
    setIsModalOpen: any,
    dataDetailPatient: any

}
const ModalDetailPatient: React.FC<Iprops> = ({ isModalOpen, setIsModalOpen, dataDetailPatient }) => {


    const handleOk = () => {
        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };



    return (
        <>
            {/* <Button type="primary" onClick={showModal}>
                Open Modal
            </Button> */}
            <Modal
                title="Thông tin chi tiết"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                width={1100}
            >
                <DetailPatient dataDetailPatient={dataDetailPatient}></DetailPatient>

            </Modal>
        </>
    );
};

export default ModalDetailPatient;