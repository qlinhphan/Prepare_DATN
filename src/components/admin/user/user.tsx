import { Button, Pagination } from "antd"
import { PlusOutlined } from '@ant-design/icons';
import { useEffect, useState } from "react";
import ModalCreateUser from "./modal.create.user";
import TableUserInAdmin from "./table";
import { findAllUsersAPI, findUserByIdAPI } from "@/axios/user.api";
import ModalUpdateUser from "./modal.update.user";
import ModalDeleteUser from "./modal.delete.user";
const User = () => {

    // create user
    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
    };

    const [current, setCurrent] = useState()
    const [pagesize, setPagesize] = useState()
    const [total, setTotal] = useState()

    const [users, setUsers] = useState([])
    const findAllUsers = async () => {
        const page = "1";
        const limit = "3"
        const rs = await findAllUsersAPI(page, limit)
        setCurrent(rs.data.current)
        setPagesize(rs.data.limit)
        setTotal(rs.data.total)
        setUsers(rs?.data?.data)
    }

    useEffect(() => {
        findAllUsers()
    }, [])

    const changePage = async (page: number) => {
        // alert(page)
        const rs = await findAllUsersAPI(page.toString(), "3")
        setCurrent(rs.data.current)
        setPagesize(rs.data.limit)
        setTotal(rs.data.total)
        setUsers(rs?.data?.data)
    }


    // update user
    const [isModalOpenUpdate, setIsModalOpenUpdate] = useState(false);
    const [dataToUpdate, setDataToUpdate] = useState({})

    const showModalUpdate = async (id: any) => {
        setIsModalOpenUpdate(true);

        const rs = await findUserByIdAPI(id)
        setDataToUpdate(rs.data.data)
    };

    // delete user
    const [isModalOpenDelete, setIsModalOpenDelete] = useState(false);
    const [dataToDel, setDataToDel] = useState({})

    const showModalDelete = async (id: number) => {
        setIsModalOpenDelete(true);
        const rs = await findUserByIdAPI(id)

        setDataToDel(rs.data.data)
    };



    return (
        <div>
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <p>Danh sách người dùng:</p>
                    <Button onClick={() => { showModal() }}> <PlusOutlined /> Thêm người dùng</Button>
                </div>
                <div>
                    <ModalCreateUser isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}
                        findAllUsers={findAllUsers}
                    ></ModalCreateUser>
                </div>
                <div style={{ marginTop: '91px' }}>
                    <TableUserInAdmin users={users} showModalUpdate={showModalUpdate}
                        showModalDelete={showModalDelete}
                    ></TableUserInAdmin>
                    <div>
                        <Pagination
                            total={total}
                            showTotal={(total) => `Total ${total} items`}
                            current={current}
                            pageSize={pagesize}
                            align="center"
                            onChange={(page) => changePage(page)}
                        />
                    </div>
                </div>
                <div>
                    <ModalUpdateUser isModalOpenUpdate={isModalOpenUpdate} setIsModalOpenUpdate={setIsModalOpenUpdate}
                        showModalUpdate={showModalUpdate} dataToUpdate={dataToUpdate} findAllUsers={findAllUsers}
                    ></ModalUpdateUser>
                </div>
                <div>
                    <ModalDeleteUser isModalOpenDelete={isModalOpenDelete} setIsModalOpenDelete={setIsModalOpenDelete}
                        dataToDel={dataToDel} findAllUsers={findAllUsers}
                    ></ModalDeleteUser>
                </div>
            </div>
        </div>
    )
}

export default User