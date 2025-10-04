import HeaderLogo from "./HeaderLogo"
import HeaderNav from "./HeaderNav"


const Header = () => {
  return (
    <header className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
      <HeaderLogo />
      <HeaderNav />
    </header>
  )
}

export default Header