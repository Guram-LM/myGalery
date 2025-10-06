import { useQuery } from "@tanstack/react-query";
import SearshPhoto from "../../app_services/react-query/query/SearshPhoto";

const useSearshPhoto = (query: string, page: number) => {
    return useQuery({
        queryKey: ["serchPhoto", query, page],
        queryFn: () => SearshPhoto(query, page),
        staleTime: 1000 * 60 * 10,
        enabled: !!query,
        refetchOnWindowFocus: false,
    })
  
}

export default useSearshPhoto