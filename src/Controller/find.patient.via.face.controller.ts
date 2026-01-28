import { Request, Response } from "express"
import fs from 'fs'
import FormData from "form-data";
import axios from "axios";
import { findPatientViaFaceService } from "../Service/find.patient.via.face.service";

const findPatientViaFaceController = async (req: Request, res: Response) => {
    try {
        const file = (req as any).file

        const rs = await findPatientViaFaceService(file)

        return res.status(200).json({
            stt: 200,
            img_of_outside: rs.imgToEn,
            user_found: rs.user,
            diabetes: rs.diabetes
        })
    } catch (error) {
        return res.status(404).json({
            stt: 400,
            message: "Doesn't exist this patient"
        })
    }
}

export { findPatientViaFaceController }