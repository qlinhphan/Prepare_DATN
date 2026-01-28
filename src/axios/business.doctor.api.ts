import axios from 'axios';


const fetchAllPatiens = async () => {
    const rs = await axios.get("http://localhost:3030/query-all-patients")

    return rs
}

const fetchDetailPatient = async (userId: number) => {
    const rs = await axios.get(`http://localhost:3030/detail-patient/${userId}`)

    return rs
}


const findPatientViaFace = async (file: any) => {
    const form = new FormData()
    form.append('file', file)
    const rs = await axios.post('http://localhost:3030/find-patient-via-face', form)

    return rs;
}

const addRecordPatientAPI = async (hbac1: number, fastingglucose: number, postprandialglucose: any, outcome: boolean, userId: number, note: string) => {
    const data = {
        hbac1: hbac1,
        fastingglucose: fastingglucose,
        postprandialglucose: postprandialglucose,
        outcome: outcome,
        userId: userId,
        note: note
    }

    console.log("check data: ", data)

    const rs = await axios.post(`http://localhost:3030/diabetes`, data)

    return rs
}

export { fetchAllPatiens, fetchDetailPatient, findPatientViaFace, addRecordPatientAPI }