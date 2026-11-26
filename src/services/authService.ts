export interface Register{
    name: string;
    email: string;
    password: string;
}

export interface Login{
    email: string;
    password: string;
}

export async function registerUser(data: Register) {
    const response = await api.post("/api/auth/register", data);
    return response.data;
}

export async function loginUser(data: Login) {
    const response = await api.post("/api/auth/login", data);
    return response.data;
}