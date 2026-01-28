import axios from 'axios';

const loginAPI = async (email: string, password: string) => {
    const form = {
        "email": email,
        "password": password
    }

    const rs = await axios.post('http://localhost:3030/login-app', form)

    return rs
}

export { loginAPI }