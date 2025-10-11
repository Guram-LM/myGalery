
import type { GalleryType } from '../../components/interface/Interface'
import BackButton from './BackButton';
import ColorComponet from './ColorComponet';
import Description from './Description';
import Dimensions from './Dimensions';
import Location from './Location';
import MetaInfo from './MetaInfo';
import PhotoContainer from './PhotoContainer';
import Upload from './Upload';
import UserInfo from './UserInfo';

interface DetailCardProp {
    data: GalleryType
}

const DetailCard:React.FC<DetailCardProp> = ({data}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 flex flex-col items-center p-4 md:p-8">

      <BackButton/>
      
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
        <PhotoContainer data={data}/>
        
        <div className="p-8 md:p-10 space-y-8">
            <UserInfo data={data}/>
            <Description data={data}/>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <MetaInfo data={data}/>
            <Dimensions data={data}/>
            <ColorComponet data={data}/>
            <Upload data={data}/>
            <Location data={data} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCard