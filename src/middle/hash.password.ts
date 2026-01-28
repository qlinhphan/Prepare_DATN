import bcrypt from 'bcrypt'
const saltRounds = 10;

const encodePassword = async (plainText: string) => {
    const rs = await bcrypt.hash(plainText, saltRounds)
    return rs
}

export default encodePassword