import { Alert, notification } from "antd"

import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'antd';
import { deleteUserByIdAPI, findAllUsersAPI } from "@/axios/user.api";

interface Iprops {
    setIsModalOpenDelete: any,
    isModalOpenDelete: any,
    dataToDel: any,
    findAllUsers: any
}

const ModalDeleteUser: React.FC<Iprops> = ({ setIsModalOpenDelete, isModalOpenDelete, dataToDel, findAllUsers }) => {

    const [idUserToDel, setIdUserToDel] = useState("")


    const handleOk = async () => {
        setIsModalOpenDelete(false);

        const rs = await deleteUserByIdAPI(+idUserToDel)

        notification.info({
            message: "Thao tác thành công",
            description: "Xóa người dùng hoàn tất"
        })

        findAllUsers()
    };

    const handleCancel = () => {
        setIsModalOpenDelete(false);
    };


    useEffect(() => {
        setIdUserToDel(dataToDel.id)
    }, [dataToDel])

    return (
        <>
            {/* <Button type="primary" onClick={showModal}>
                Open Modal
            </Button> */}
            <Modal
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpenDelete}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Alert message={`Bạn muốn xóa người dùng với id là: ${idUserToDel}`} type="warning" />
            </Modal>
        </>
    );
};

export default ModalDeleteUser;