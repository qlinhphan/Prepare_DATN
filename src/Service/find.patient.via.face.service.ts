import fs from 'fs'
import FormData from "form-data";
import axios from "axios";
import { PrismaClient } from '@prisma/client';
import { findUserById } from './user.service';
import { queryDiabetesByUserId } from './diabetes.service';
const prisma = new PrismaClient()
const findPatientViaFaceService = async (file: any) => {
    let imgToEn = null;
    let user = null
    let diabetes = null
    if (file != null) {
        const formData = new FormData();
        formData.append(
            "file",
            fs.createReadStream(file.path),
            {
                filename: file.originalname,
                contentType: file.mimetype,
            }
        );
        const response = await axios.post('http://127.0.0.1:8008/infer', formData,
            {
                headers: {
                    ...formData.getHeaders()
                },
            }
        );

        imgToEn = response.data

        const imgEncodeOfUsers = await prisma.user.findMany() // bao gom ca nhung nguoi chua co anh cung trong nay
        const imgEncodeOk: number[][] = []; // tat ca nhung benh nhan co anh
        const patientId = []   // id tuong ung cua benh nhan co anh
        for (let i = 0; i < imgEncodeOfUsers.length; i++) {
            if (imgEncodeOfUsers[i].arrauth != null) {
                imgEncodeOk.push(imgEncodeOfUsers[i].arrauth as number[])
                patientId.push(imgEncodeOfUsers[i].id)
            }
        }

        // console.log(imgEncodeOk)
        let substraction = [] // tim so nho nhat cua phep hieu trong nay va tat nhien so do phai nho hon 1
        for (let i = 0; i < imgEncodeOk.length; i++) {
            let result = 0
            for (let t = 0; t < 512; t++) {
                result += Math.pow((imgEncodeOk[i][t] - imgToEn[t]), 2)
            }
            substraction.push(result)
            // break;
        }

        console.log(patientId)
        console.log(substraction)

        let min_substraction = Math.min(...substraction)
        let point_ok = 0.001 // xac nhan diem do vua be nhat va vua be hon 1
        if (min_substraction < 1) {
            point_ok = min_substraction
        }
        console.log(min_substraction)

        let index_ok = 0.001 // xac nhan day la index cua nguoi co khoang cach thoa man be nhat va be hon 1
        for (let i = 0; i < substraction.length; i++) {
            if (point_ok == substraction[i]) {
                index_ok = i
            }
        }

        let id_patient = patientId[index_ok] // id thoa man bai toan
        console.log(id_patient)

        user = await findUserById(id_patient)

        diabetes = await queryDiabetesByUserId(user.id)
    }

    return { imgToEn, user, diabetes }
}

export { findPatientViaFaceService }