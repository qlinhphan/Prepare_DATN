import { PrismaClient } from "@prisma/client"
import { JsonArray } from "@prisma/client/runtime/library"
import encodePassword from "../middle/hash.password"
const prisma = new PrismaClient()

const addUserService = async (fullname: string, birthday: string, address: string, image: string, arrauth: JsonArray, roleId: string, email: string, password: string) => {
    const rs = await prisma.user.create({
        data: {
            fullname: fullname,
            birthday: birthday,
            address: address,
            image: image,
            arrauth: arrauth,
            roleId: +roleId,
            email: email,
            password: await encodePassword(password)
        }
    })

    return rs
}

const updateUserById = async (id: number, fullname: string, birthday: string, address: string, image: string,

    roleId: number, email: string, password: string
) => {
    const findUserById = await prisma.user.findUnique({
        where: {
            id: id
        }
    })

    if (findUserById == null) {
        throw new Error("not exist this user to update")
    }

    const rs = await prisma.user.update({
        where: {
            id: id
        },
        data: {
            fullname: fullname ? fullname : findUserById?.fullname,
            birthday: birthday ? birthday : findUserById?.birthday,
            address: address ? address : findUserById?.address,
            image: image ? image : findUserById?.image,
            roleId: roleId ? roleId : findUserById?.roleId,
            email: email ? email : findUserById?.email,
            password: password ? await encodePassword(password) : findUserById?.email
        }
    })

    return rs;
}

const deleteUserById = async (id: number) => {
    const findUserById = await prisma.user.findUnique({
        where: {
            id: id
        }
    })

    if (findUserById == null) {
        throw new Error("not exist this user to delete")
    }

    const rs = await prisma.user.delete({
        where: {
            id: id
        }
    })

    return rs
}

const findUserById = async (id: number) => {
    const rs = await prisma.user.findUnique({
        where: {
            id: id
        }
    })

    if (rs == null) {
        throw new Error("not exist this user to show")
    }

    return rs
}

const findAllUsers = async (page: number, limit: number) => {
    const skips = (page - 1) * limit
    const dataOfpage = await prisma.user.findMany({ take: limit, skip: skips })
    const dataAll = await prisma.user.findMany()
    const current = page
    const total = dataAll.length


    return { current, total, limit, dataOfpage }
}

export { addUserService, updateUserById, deleteUserById, findUserById, findAllUsers }