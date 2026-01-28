import axios from 'axios';

const addUserAPI = async (fullname: string, birthday: string, address: string, roleId: string, file: any, email: string, password: string) => {
    const form = new FormData();
    form.append("fullname", fullname);
    form.append('birthday', birthday);
    form.append("address", address);
    form.append("roleId", roleId);
    form.append("file", file);
    form.append("email", email);
    form.append("password", password);

    const rs = await axios.post('http://localhost:3030/users', form)
    return rs;
}

const findAllUsersAPI = async (page: string, limit: string) => {
    const rs = await axios.get(`http://localhost:3030/users?page=${page}&limit=${limit}`)
    return rs;
}

const findUserByIdAPI = async (id: number) => {
    const rs = await axios.get(`http://localhost:3030/users/${id}`)
    return rs;
}

const updateUserByIdAPI = async (id: number, fullname: string, birthday: string, address: string, roleId: string, email: string, password: string) => {
    const form = new FormData();
    form.append("fullname", fullname);
    form.append('birthday', birthday);
    form.append("address", address);
    form.append("roleId", roleId);
    form.append("email", email);
    form.append("password", password);

    const rs = await axios.put(`http://localhost:3030/users/${id}`, form)
    return rs;
}

const deleteUserByIdAPI = async (id: number) => {
    const rs = await axios.delete(`http://localhost:3030/users/${id}`)
    return rs
}

export { addUserAPI, findAllUsersAPI, findUserByIdAPI, updateUserByIdAPI, deleteUserByIdAPI }