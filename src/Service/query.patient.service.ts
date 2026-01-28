import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

const queryListPatientsService = async (roleId: string) => {
    const rs = await prisma.user.findMany({
        where: {
            roleId: +roleId
        }
    })

    return rs
}

const queryDetailPatientService = async (userId: string) => {
    //unique
    const user = await prisma.user.findUnique({
        where: {
            id: +userId
        }
    })

    //arr
    const diabetes = await prisma.diabete.findMany({
        where: {
            userId: +userId
        }
    })

    return { user, diabetes }
}



export { queryListPatientsService, queryDetailPatientService }