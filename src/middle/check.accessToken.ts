const secret = "asdgbqkasdnqwoenjdsahfoueqjanshdnqlajsdoiasfjllkdjflk567890---"
import { NextFunction, Request, Response } from 'express'
import { access } from 'fs'
import jwt from 'jsonwebtoken'

const checkAccessToken = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1]
    // console.log(token)
    if (token != null) {
        var decoded = jwt.verify(token, secret);
        const email = (decoded as any).email;
        (req as any).email = email

        if (decoded) {
            next()
        }
        else {
            return res.status(400).json({
                stt: 400,
                message: "it can be accesstoken which is empty"
            })
            // next()
        }

    } else {
        return res.status(400).json({
            stt: 400,
            message: "it can be accesstoken which is empty"
        })
    }




    // var decoded = jwt.verify(accessToken, 'shhhhh');
    // console.log(decoded)
}

export default checkAccessToken