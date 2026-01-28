import { Request, Response } from "express";
import { loginAgainService, loginService, logoutService } from "../Service/auth.service";

const loginController = async (req: Request, res: Response) => {
    try {
        const email = req.body.email
        const password = req.body.password
        const rs = await loginService(email, password)

        // req.cookies("user-login", rs.refreshToken)
        res.cookie("user-login", rs.refreshToken)
        return res.status(200).json({
            stt: 200,
            message: "login user successfully",
            data: {
                payload: rs.payloadForAccessToken,
                accessToken: rs.accessToken,
                refreshToken: rs.refreshToken
            }
        })
    } catch (error) {
        return res.status(400).json({
            stt: 400,
            message: "login user unsuccessfully"
        })
    }
}

const loginAgainController = async (req: Request, res: Response) => {
    const headers = req.rawHeaders.find(x => x.startsWith('user-login='))
    const refreshToken = headers?.split("=")[1]


    if (refreshToken != null) {
        const rs = await loginAgainService(refreshToken)

        res.cookie("user-login", rs.refreshTokenNew)

        return res.status(200).json({
            stt: 200,
            message: "login again success",
            data: {
                payload: rs.payloadForAccessToken,
                accessToken: rs.accessToken,
                refreshToken: rs.refreshTokenNew
            }
        })
    }

}

const logoutController = async (req: Request, res: Response) => {
    await logoutService((req as any).email)
    // res.clearCookie("user-login")
    return res
        .status(200)
        .clearCookie("user-login")
        .send("logout success")
}

export { loginController, loginAgainController, logoutController }