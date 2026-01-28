import { PrismaClient } from "@prisma/client"
import comparePassword from "../middle/compare.password"
const prisma = new PrismaClient()
import jwt from "jsonwebtoken"
import 'dotenv/config'


const loginService = async (email: string, password: string) => {
    const findUserByEmail = await prisma.user.findFirst({
        where: {
            email: email
        }
    })

    if (findUserByEmail == null) {
        throw new Error("Not exist this user")
    }

    const checkPass = await comparePassword(password, findUserByEmail.password)

    if (!checkPass) {
        throw new Error("Not exist this user")
    }

    const payloadForAccessToken = {
        fullname: findUserByEmail.fullname,
        address: findUserByEmail.address,
        birthday: findUserByEmail.birthday,
        roleId: findUserByEmail.roleId,
        email: findUserByEmail.email
    }
    const payloadForRefreshToken = {
        email: findUserByEmail.email,
        roleId: findUserByEmail.roleId
    }

    const secret = "asdgbqkasdnqwoenjdsahfoueqjanshdnqlajsdoiasfjllkdjflk567890---"

    const accessToken = await jwt.sign(payloadForAccessToken, secret, { expiresIn: '7 DAYS' })
    const refreshToken = await jwt.sign(payloadForRefreshToken, secret, { expiresIn: '12 YEARS' })


    await prisma.user.update({
        where: {
            id: findUserByEmail.id
        },
        data: {
            refreshToken: refreshToken
        }
    })

    return { accessToken, payloadForAccessToken, refreshToken };
}

const loginAgainService = async (refreshToken: string) => {
    const userByRefreshToken = await prisma.user.findFirst({
        where: {
            refreshToken: refreshToken
        }
    })

    if (userByRefreshToken == null) {
        throw new Error(
            "Error accesstoken"
        )
    }

    const payloadForAccessToken = {
        fullname: userByRefreshToken.fullname,
        address: userByRefreshToken.address,
        birthday: userByRefreshToken.birthday,
        roleId: userByRefreshToken.roleId,
        email: userByRefreshToken.email
    }
    const payloadForRefreshToken = {
        email: userByRefreshToken.email,
        roleId: userByRefreshToken.roleId
    }

    const secret = "asdgbqkasdnqwoenjdsahfoueqjanshdnqlajsdoiasfjllkdjflk567890---"

    const accessToken = await jwt.sign(payloadForAccessToken, secret, { expiresIn: '7 DAYS' })
    const refreshTokenNew = await jwt.sign(payloadForRefreshToken, secret, { expiresIn: '12 YEARS' })


    await prisma.user.update({
        where: {
            id: userByRefreshToken.id
        },
        data: {
            refreshToken: refreshTokenNew
        }
    })

    return { accessToken, payloadForAccessToken, refreshTokenNew };
}

const logoutService = async (email: string) => {
    const findUserByEmail = await prisma.user.findFirst({
        where: {
            email: email
        }
    })

    if (findUserByEmail == null) {
        throw new Error("Not exist this user")
    }

    await prisma.user.update({
        where: {
            id: findUserByEmail.id
        },
        data: {
            refreshToken: null
        }
    })
}


export { loginService, loginAgainService, logoutService }