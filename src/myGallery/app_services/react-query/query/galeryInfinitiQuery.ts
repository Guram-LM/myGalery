import type { GalleryType } from '../../../components/interface/Interface';
import { $axios } from '../../axios/AxiosWrapper';

const galeryInfinitiQuery = async (
  limit: number,
  pageParam: number
): Promise<GalleryType[]> => {
  try {
    const result = await $axios.get('/photos', {
      params: { page: pageParam, per_page: limit },
    });
    return result.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export default galeryInfinitiQuery;
