import { fetchAllPatiens, fetchDetailPatient } from "@/axios/business.doctor.api"
import TablePatient from "./table.patient"
import { useEffect, useState } from "react"
import DetailPatient from "./detail.patient"
import ModalDetailPatient from "./modal.detail.patient"
import CardIntroduce from "./card.intro"
import { useDispatch } from "react-redux"
import ModalCreateRecordPatient from "./modal.create.record.patient"
import { Input } from "antd"

const Patient = () => {

    const [allPatients, setAllPatients] = useState([])
    // const dispatch = useDispatch()

    const fetchAllPatiensOk = async () => {
        const rs = await fetchAllPatiens()
        setAllPatients(rs.data.data)

        // dispatch({ type: 'search-patient-by-img', payload: rs.data.data })
    }

    useEffect(() => {
        fetchAllPatiensOk()
    }, [])

    // modal table detail
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [dataDetailPatient, setDataDetailPatient] = useState({})
    const showModal = async (id: number) => {
        setIsModalOpen(true);

        const rs = await fetchDetailPatient(id)
        setDataDetailPatient(rs?.data)
    };



    return (
        <div>
            <div style={{ marginRight: '17px', marginTop: '730px' }}>


                <div style={{ marginTop: '900px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div style={{ width: '48%' }}>
                            <hr style={{ width: '100%' }}></hr>
                            <div>Tìm kiếm</div>
                            <hr></hr>
                            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '17px' }}>
                                <div style={{ width: '200px' }}>Tìm theo email:</div>
                                <Input placeholder="Tìm thông tin bệnh nhân theo email..." />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '5px' }}>
                                <div style={{ width: '200px' }}>Tìm theo họ tên:</div>
                                <Input placeholder="Tìm thông tin bệnh nhân theo họ tên..." />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '5px' }}>
                                <div style={{ width: '200px' }}>Tìm theo mã:</div>
                                <Input placeholder="Tìm thông tin bệnh nhân theo mã bệnh nhân..." />
                            </div>
                        </div>
                        <div style={{ width: '48%' }}>

                            <hr></hr>
                            <div>Thông tin bệnh nhân & bệnh án</div>
                            <hr></hr>
                        </div>
                    </div>
                    <div style={{ marginTop: '30px' }}>
                        <TablePatient allPatients={allPatients} showModal={showModal}></TablePatient>
                    </div>

                </div>

            </div>
            <div>
                <ModalDetailPatient isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} dataDetailPatient={dataDetailPatient}></ModalDetailPatient>
            </div>

        </div>
    )
}

export default Patient