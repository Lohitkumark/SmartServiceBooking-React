import type { User } from "../auth/authslice"

interface LoginCredentials {
    email: string;
    password: string;
}

interface LoginResponse{
   user:User
    token:string;
}

export const loginUser = async (credentials : LoginCredentials) : Promise<LoginResponse> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if(credentials.email === "admin@example.com" && credentials.password === "admin@123"){
        return {
            user : {
                id:"1",
                name: "Admin user",
                email: "admin@example.com",
                role:"Admin"
            },
            token:"mock token",
        }
    }

    throw new Error("Invalid email or password");
}