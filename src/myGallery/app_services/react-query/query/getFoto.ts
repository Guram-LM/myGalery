import type { GalleryType } from '../../../components/interface/Interface';
import { $axios } from '../../axios/AxiosWrapper';

const getFoto = async (id: string): Promise<GalleryType[]> => {
  try {
    const result = await $axios.get(`/photos/${id}`);
    return result.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export default getFoto;
