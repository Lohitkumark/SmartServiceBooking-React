import { createAsyncThunk } from "@reduxjs/toolkit"

import { loginUser } from "../services/authService"

import type {User} from "./authslice"

interface LoginCredentials {
    email: string;
    password: string;
}

interface LoginResponse{
   user:User
    token:string;
}

export const loginThunk = createAsyncThunk<LoginResponse, LoginCredentials, { rejectValue : string }>("auth/login", async(credentials, {rejectWithValue}) => {
    try {
        return await loginUser(credentials);
    } catch (error) {
        return rejectWithValue(error instanceof Error ? error.message : "Login failed")

    }
})


