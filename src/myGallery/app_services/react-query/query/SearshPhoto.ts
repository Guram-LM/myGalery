import { $axios } from "../../axios/AxiosWrapper"


const SearshPhoto = async (query: string, page = 1, per_page = 20) => {
  const result = await $axios.get("/search/photos",{
    params: {query, page,per_page}
  })
  return result.data
}

export default SearshPhoto