import { Request, Response } from "express"
import { queryListPatientsService, queryDetailPatientService } from "../Service/query.patient.service"

const queryListPatientsController = async (req: Request, res: Response) => {
    const rs = await queryListPatientsService("3")

    return res.status(200).json({
        stt: 200,
        message: "fetch all patients successfully",
        data: rs
    })
}

const queryDetailPatientController = async (req: Request, res: Response) => {
    const userId = req.params.id
    console.log("idUser: ", userId)
    const { user, diabetes } = await queryDetailPatientService(userId)

    return res.status(200).json({
        stt: 200,
        message: 'fetch infor via userId ok',
        user: user,
        diabetes: diabetes
    })
}

export { queryListPatientsController, queryDetailPatientController }