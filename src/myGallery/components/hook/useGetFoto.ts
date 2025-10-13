import {
  useQuery,
  type QueryKey,
  type UseQueryOptions,
} from '@tanstack/react-query';
import getFoto from '../../app_services/react-query/query/getFoto';
import type { GalleryType } from '../interface/Interface';

const useGetFoto = (
  id: string,
  options?: Omit<
    UseQueryOptions<GalleryType, Error, GalleryType, QueryKey>,
    'queryKey' | 'queryFn'
  >
) => {
  return useQuery({
    queryKey: ['foto', id],
    queryFn: () => getFoto(id),
    enabled: !!id && (options?.enabled ?? true),
    refetchOnWindowFocus: false,
    ...options,
  });
};

export default useGetFoto;
