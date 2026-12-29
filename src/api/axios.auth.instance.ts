// configure an authenticated axios instance to make authenticated requests to supabase 
import axios from "axios";
import { getSession } from "../services/supabase/supabaseAuthService";






const api_base_url = import.meta.env.VITE_API_BASE_URL 

export const authenticatedAxios = axios.create({
    baseURL: api_base_url,
    timeout: 20000
})


// intercept request and attach access tokens to it if the user has an active session
authenticatedAxios.interceptors.request.use( async (config) => {
    const session = await getSession()

    if(session?.access_token) {
        config.headers.Authorization = `Bearer ${ session.access_token }`
    }

    return config
    },
    (error) => {
        return Promise.reject(error)
    }
)