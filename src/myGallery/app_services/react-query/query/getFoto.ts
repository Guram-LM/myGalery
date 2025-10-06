import { $axios } from "../../axios/AxiosWrapper"

const getFoto = async (id:string) => {
  const result = await $axios.get(`/photos/${id}`)
  return result.data
}

export default getFoto