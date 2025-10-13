import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface NavType {
  name: string;
  url: string;
  key: string;
}

const HeaderNav = () => {
  const { t } = useTranslation();

  const nav: NavType[] = [
    { name: 'Home', url: '/', key: 'nav.home' },
    { name: 'About', url: '/about', key: 'nav.about' },
    { name: 'Contact', url: '/contact', key: 'nav.contact' },
  ];

  return (
    <nav className="flex gap-6">
      {nav.map((item, index) => (
        <NavLink
          to={item.url}
          key={index}
          className={({ isActive }) =>
            `relative px-2 py-1 transition-all duration-300 font-semibold ${
              isActive
                ? 'text-teal-400 scale-105 after:absolute after:left-0 after:-bottom-1 after:w-full after:h-1 after:bg-teal-400 after:rounded-full after:transition-all after:duration-300'
                : 'text-white hover:text-teal-400'
            }`
          }
        >
          {t(item.key)}
        </NavLink>
      ))}
    </nav>
  );
};

export default HeaderNav;
