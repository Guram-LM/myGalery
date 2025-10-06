import Galery from "../galery/Galery"
import Search from "../search/Search"


const Home = () => {
  return (
    <div className="flex w-full flex-col gap-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Search/>
      <Galery/>
    </div>
  )
}

export default Home