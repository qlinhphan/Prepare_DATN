import { Request, Response } from "express"
import { addUserService, deleteUserById, findAllUsers, findUserById, updateUserById } from "../Service/user.service";
import fs from 'fs'
import FormData from "form-data";
import axios from "axios";

const helloUser = (req: Request, res: Response) => {
    return res.send('this is hello');
}

const addOneUser = async (req: Request, res: Response) => {
    const file = (req as any).file
    let imgToEn = null;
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

    }


    const fullname = req.body.fullname
    const birthday = req.body.birthday
    const address = req.body.address
    const image = (req as any).saveFile
    const arrauth = imgToEn
    const roleId = req.body.roleId
    const email = req.body.email
    const password = req.body.password

    const rs = await addUserService(fullname, birthday, address, image, arrauth, roleId, email, password)

    return res.status(201).json({
        "stt": 201,
        "message": "create successfully",
        "data": rs
    })
}

const updateUser = async (req: Request, res: Response) => {

    try {
        const id = req.params.id
        const fullname = req.body.fullname
        const birthday = req.body.birthday
        const address = req.body.address
        const image = (req as any).saveFile
        const roleId = req.body.roleId
        const email = req.body.email
        const password = req.body.password

        const rs = await updateUserById(+id, fullname, birthday, address, image, +roleId, email, password)

        return res.status(200).json({
            "stt": 200,
            "message": "update successfully",
            "data": rs
        })
    } catch (error: any) {
        return res.status(400).json({
            "stt": 400,
            "message": error.message,
        })
    }
}

const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = req.params.id
        await deleteUserById(+id)

        return res.status(200).json({
            "stt": 200,
            "message": "delete successfully",
        })
    } catch (error: any) {
        return res.status(400).json({
            "stt": 400,
            "message": error.message,
        })
    }
}

const findById = async (req: Request, res: Response) => {
    try {
        const rs = await findUserById(+req.params.id)

        return res.status(200).json({
            "stt": 200,
            "message": "display successfully",
            "data": rs
        })
    } catch (error: any) {
        return res.status(400).json({
            "stt": 400,
            "message": error.message,
        })
    }
}

const getAllUsers = async (req: Request, res: Response) => {

    const page = Number(req.query.page)
    const limit = Number(req.query.limit)

    const rs = await findAllUsers(page, limit)

    return res.status(200).json({
        "stt": 200,
        "message": "display successfully",
        "current": rs.current,
        "total": rs.total,
        "limit": rs.limit,
        "data": rs.dataOfpage
    })
}

export { helloUser, addOneUser, updateUser, deleteUser, findById, getAllUsers }