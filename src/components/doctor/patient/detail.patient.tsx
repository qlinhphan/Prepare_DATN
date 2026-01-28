import React, { useEffect, useState } from "react";
import "./detail.css"
import { useSelector } from "react-redux";
import { Button } from "antd";
import writeXlsxFile from 'write-excel-file'


type LabResult = {
    hba1c: number;
    fastingGlucose: number;
    postprandialGlucose: number;
    outcome: "Positive" | "Negative";
};

type Patient = {
    id: string;
    email: string;
    fullName: string;
    address: string;
    birthYear: number;
    labResult: LabResult;
};

interface Iprops {
    dataDetailPatient: any
}

const DetailPatient: React.FC<Iprops> = ({ dataDetailPatient }) => {

    // infor user in table
    const [user, setUser] = useState({})
    const [diabetes, setDiabetes] = useState([])

    // const userFromImg = useSelector((state: any) => state.patientSearchByImg)

    useEffect(() => {
        console.log(dataDetailPatient)
        setUser(dataDetailPatient.user)
        setDiabetes(dataDetailPatient.diabetes)

        // console.log(userFromImg)
    }, [dataDetailPatient])


    // 🔹 Dữ liệu demo (sau này thay bằng API)
    const patient = {
        id: (user as any)?.id,
        email: (user as any)?.email,
        fullName: (user as any)?.fullname,
        address: (user as any)?.address,
        birthYear: (user as any)?.birthday,
        // labResult: {
        //     hba1c: 6.8,
        //     fastingGlucose: 110,
        //     postprandialGlucose: 165,
        //     outcome: "Positive",
        // },
    };

    const exportXlsx = async (data: any) => {

        let schema = [
            {
                column: 'Ma benh nhan',
                type: Number,
                value: (d: { id: any; }) => Number(d.id)
            },
            {
                column: 'Email',
                type: String,
                value: (d: { email: any; }) => d.email
            },
            {
                column: 'Ho Ten',
                type: String,
                value: (d: { fullName: any; }) => d.fullName
            },
            {
                column: 'Dia chi',
                type: String,
                value: (d: { address: any; }) => d.address
            },
            {
                column: 'Nam sinh',
                type: Number,
                value: (d: { birthYear: any; }) => Number(d.birthYear)
            }
        ]

        await writeXlsxFile(data, {
            schema,
            fileName: 'file.xlsx'
        })



    }

    return (
        <div className="container">

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h2>THÔNG TIN BỆNH NHÂN</h2>
                <div><Button onClick={() => { exportXlsx([patient]) }}>Xuất dưới dạng excel</Button></div>
            </div>

            {/* Thông tin bệnh nhân */}
            <div className="info-grid">

                <label>Mã bệnh nhân:</label>
                <input value={patient.id} readOnly />

                <label>Email:</label>
                <input value={patient.email} readOnly />

                <label>Họ tên:</label>
                <input value={patient.fullName} readOnly />

                <label>Địa chỉ:</label>
                <input value={patient.address} readOnly />

                <label>Năm sinh:</label>
                <input value={patient.birthYear} readOnly />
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
                        diabetes?.map((x) => {
                            return (
                                <tr>
                                    <td>{(x as any).time}</td>
                                    <td>{(x as any).hbac1}</td>
                                    <td>{(x as any).fastingglucose}</td>
                                    <td>{(x as any).postprandialglucose}</td>
                                    <td>{(x as any).outcome == true ? <div style={{ backgroundColor: 'red', color: 'wheat' }}>Bệnh</div> : <div style={{ backgroundColor: 'green', color: 'wheat' }}>Không bệnh</div>}</td>
                                    {/* <td
                                        className={
                                            (x as any).outcome === false
                                                ? "khong benh"
                                                : "benh"
                                        }
                                    >
                                        {(x as any).outcome}
                                    </td> */}
                                </tr>
                            )
                        })
                    }
                    <div><span style={{ color: 'red' }}>*</span>Nếu kết quả là bệnh thì bạn nên cân nhắc khám lại</div>
                    {/* <tr>
                        <td>{patient.labResult.hba1c}</td>
                        <td>{patient.labResult.hba1c}</td>
                        <td>{patient.labResult.fastingGlucose}</td>
                        <td>{patient.labResult.postprandialGlucose}</td>
                        <td
                            className={
                                patient.labResult.outcome === "Positive"
                                    ? "outcome-positive"
                                    : "outcome-negative"
                            }
                        >
                            {patient.labResult.outcome}
                        </td>
                    </tr> */}
                </tbody>
            </table>
        </div>
    );
};

export default DetailPatient;
