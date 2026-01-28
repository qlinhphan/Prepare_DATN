import { Request, Response } from "express";
import { addDiabetesService } from "../Service/diabetes.service";
// hbac1: number, fastingglucose: number, postprandialglucose: number, outcome: boolean, userId: number

const addDiabetesController = async (req: Request, res: Response) => {
    try {
        const hbac1 = req.body.hbac1
        const fastingglucose = req.body.fastingglucose
        const postprandialglucose = req.body.postprandialglucose
        const outcome = req.body.outcome
        const userId = req.body.userId
        const note = req.body.note

        // console.log(req.body)

        const rs = await addDiabetesService(hbac1, fastingglucose, postprandialglucose, outcome, userId, note)

        return res.status(201).json({
            stt: 201,
            message: "create successfully",
            data: rs
        })
    } catch (error: any) {
        return res.status(404).json({
            stt: 404,
            error: "don't create successfully",
            message: error.message
        })
    }
}

export { addDiabetesController }