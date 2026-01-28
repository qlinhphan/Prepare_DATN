import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

const addDiabetesService = async (hbac1: number, fastingglucose: number, postprandialglucose: number, outcome: boolean, userId: number, note: string) => {
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        }
    })

    if (user == null) {
        throw new Error("This user is not exist")
    }

    const diabeFind = await prisma.diabete.findMany({
        where: {
            userId: userId
        }
    })
    let maxTime = 0;

    if (diabeFind.length >= 1) {
        let idOfUserInDiabet: number[] = []
        for (let i = 0; i < diabeFind.length; i++) {
            idOfUserInDiabet.push(Number(diabeFind[i].time))
            // console.log(typeof diabeFind[i].time)
        }

        maxTime = Math.max(...idOfUserInDiabet)
    }


    const diabe = await prisma.diabete.create({
        data: {
            hbac1: hbac1,
            fastingglucose: fastingglucose,
            postprandialglucose: postprandialglucose,
            outcome: outcome,
            note: note,
            userId: userId,
            time: maxTime + 1
        }
    })

    return diabe
}

const queryDiabetesByUserId = async (userId: number) => {
    const rs = await prisma.diabete.findMany({
        where: {
            userId: userId
        }
    })

    return rs
}

export { addDiabetesService, queryDiabetesByUserId }