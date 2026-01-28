import bcrypt from 'bcrypt'

const comparePassword = async (plain: string, hash: string) => {
    const rs = await bcrypt.compare(plain, hash)
    return rs
}

export default comparePassword