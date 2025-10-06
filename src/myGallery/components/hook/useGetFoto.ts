import { useQuery } from "@tanstack/react-query"
import getFoto from "../../app_services/react-query/query/getFoto"


const useGetFoto = (id: string) => {
  return useQuery({
    queryKey: ["foto",id],
    queryFn: () => getFoto(id),
    enabled: !!id,
    refetchOnWindowFocus: false,
  })
}

export default useGetFoto