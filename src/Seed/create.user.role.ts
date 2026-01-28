import { PrismaClient } from "@prisma/client"
import { JsonArray } from "@prisma/client/runtime/library"
import { name } from "ejs";
const prisma = new PrismaClient()


// fullname      String
//   birthday      String
//   address       String
const CreateUserRoleSeed = async () => {
    const roles = await prisma.role.findMany();
    if (roles.length == 0) {
        await prisma.role.createMany({
            data: [
                { name: 'admin' },
                { name: 'doctor' },
                { name: "patient" }
            ]
        })

        const roleAdmin = await prisma.role.findFirst({
            where: {
                name: "admin"
            }
        })
        const roleDoctor = await prisma.role.findFirst({
            where: {
                name: "doctor"
            }
        })

        await prisma.user.createMany({
            data: [
                { fullname: "admin", birthday: "", address: "", roleId: roleAdmin?.id, email: "admin@gmail.com", password: 'admin' },
                { fullname: "doctor", birthday: "", address: "", roleId: roleDoctor?.id, email: 'doctor@gmail.com', password: 'doctor' },
            ]
        })
        console.log("Update DB ROLE AND USER")
    } else {
        console.log("Don't Update DB ROLE AND USER")
    }
}

export default CreateUserRoleSeed