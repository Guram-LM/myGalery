import HeaderLogo from "./HeaderLogo"
import HeaderNav from "./HeaderNav"
import Translate from "./Translate"


const Header = () => {
  return (
    <header className="bg-gray-900 text-white px-12 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
      <HeaderLogo />
      <HeaderNav />
      <Translate/>
    </header>
  )
}

export default Header