import axios from "axios";
import { Request, Response } from "express";
import fs from 'fs'
import FormData from "form-data";



const apiPython = async (req: Request, res: Response) => {
    try {
        const file = (req as any).file
        const formData = new FormData();
        formData.append(
            "file",
            fs.createReadStream(file.path),
            {
                filename: file.originalname,
                contentType: file.mimetype,
            }
        );
        const response = await axios.post('http://127.0.0.1:8000/infer', formData,
            {
                headers: {
                    ...formData.getHeaders()
                },
            }

        );
        return res.status(201).json({
            "data": response.data
        })
    } catch (error) {
        return res.status(400).json({
            "data": error
        })
    }
};

export default apiPython