import useDebounc from '../../components/hook/useDebounc';
import { useGlobalState } from '../../zustand/useGlobalState';
import Galery from '../galery/Galery';
import Search from '../search/Search';

const Home = () => {
  const { searchQuery } = useGlobalState();
  const debauns = useDebounc(searchQuery);
  return (
    <div
      className="flex w-full flex-col bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-6 rounded-lg

"
    >
      <Search />
      {debauns.trim() === '' && <Galery />}
    </div>
  );
};

export default Home;
