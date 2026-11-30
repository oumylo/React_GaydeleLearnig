import api from "./api.js";

export async function login(email, password) {

    return api.post('/auth/login', {
        email: email,
        password: password
    })
}