import type { GalleryType } from '../../../components/interface/Interface';
import { $axios } from '../../axios/AxiosWrapper';

const SearshPhoto = async (
  query: string,
  page = 1,
  per_page = 20
): Promise<GalleryType[]> => {
  try {
    const result = await $axios.get('/search/photos', {
      params: { query, page, per_page },
    });
    return result.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export default SearshPhoto;
