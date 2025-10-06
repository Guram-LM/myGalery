import axios from "axios"
import { MY_API_KEY } from "../api-key/Api_Key"

export const $axios = axios.create({
    baseURL: "https://api.unsplash.com",
    headers: {
        Authorization: `Client-ID ${MY_API_KEY}`,
        "Accept-Version": "v1"
    }
})