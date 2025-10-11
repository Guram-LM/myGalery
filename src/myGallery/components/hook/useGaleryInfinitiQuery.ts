import { useInfiniteQuery } from '@tanstack/react-query';
import galeryInfinitiQuery from '../../app_services/react-query/query/galeryInfinitiQuery';



const limit = 20
const useGaleryInfinitiQuery = () => {
  return useInfiniteQuery({
    queryKey: ["galeryInfinitiQuery", {limit}],
    queryFn: ({ pageParam = 1 }) => galeryInfinitiQuery(limit, pageParam as number),
    getNextPageParam: (lastPage, allPages) =>
    lastPage.length < limit ? undefined : allPages.length + 1,
    initialPageParam: 1,
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  })
}

export default useGaleryInfinitiQuery









   