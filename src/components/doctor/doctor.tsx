import { Outlet } from "react-router"
import DoctorFooter from "./footer"
import HeaderDoctor from "./header"
import { Button } from "antd"
import CardIntroduce from "./patient/card.intro"
import ModalFindPatientViaFace from "./modal.find.patient.via.face"
import { useState } from "react"
import ModalCreateRecordPatient from "./patient/modal.create.record.patient"
import ViaCamera from "./modal.find.via.camera"
// import '../../../public/images/backg.png'

const Doctor = () => {

    // modal find patient via face
    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };

    // camera
    const [isModalOpenCamera, setIsModalOpenCamera] = useState(false);
    const showModalCamera = () => {
        setIsModalOpenCamera(true);
    };

    //modal add record patient - them ho so kham benh
    const [isModalOpenRecordPatient, setIsModalOpenRecordPatient] = useState(false);
    const showModalRecordPatient = () => setIsModalOpenRecordPatient(true);
    return (
        <div>
            <div style={{ position: 'relative' }}>
                <div style={{ width: '100%', height: '100vh', position: 'absolute', zIndex: 1 }}>
                    <div style={{ position: 'absolute', zIndex: 2, width: '99%', marginTop: '710px', marginLeft: '6.9px' }}>
                        <CardIntroduce></CardIntroduce>
                    </div>
                    <img src="../../../public/images/backg.png" style={{ width: '100%', height: '100%' }}></img>

                </div>
                <div style={{ position: 'absolute', zIndex: 2, width: '100%' }}>
                    <div style={{ boxShadow: '3px 3px 15px grey', position: 'fixed', top: 0, width: '100%', zIndex: 5 }}>
                        <HeaderDoctor showModal={showModal} showModalRecordPatient={showModalRecordPatient} showModalCamera={showModalCamera}></HeaderDoctor>
                    </div>
                    <div style={{ marginTop: '360px', marginLeft: '17px' }}>
                        <Outlet></Outlet>
                    </div>
                    {/* position: 'fixed', bottom: '0', width: '100%', */}
                </div>
            </div>
            <div>
                <ModalFindPatientViaFace isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}></ModalFindPatientViaFace>
            </div>
            <div>
                <ViaCamera isModalOpenCamera={isModalOpenCamera} setIsModalOpenCamera={setIsModalOpenCamera}></ViaCamera>
            </div>
            <div>
                <ModalCreateRecordPatient isModalOpenRecordPatien={isModalOpenRecordPatient}
                    setIsModalOpenRecordPatient={setIsModalOpenRecordPatient}
                ></ModalCreateRecordPatient>
            </div>
            {/* <div>
                <div style={{ position: 'absolute', zIndex: 2, marginTop: '730px', width: '100%' }}>
                    <DoctorFooter></DoctorFooter>
                </div>
            </div> */}
        </div>
    )
}

export default Doctor