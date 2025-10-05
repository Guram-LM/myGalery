import { Route, Routes } from 'react-router-dom'
import About from '../pages/about/About'
import Contact from '../pages/contact/Contact'
import Home from '../pages/home/Home'
import App_Layout from '../pages/App_Layout'
import SuccessPage from '../pages/SuccessPage/SuccessPage'

const AppNavigation = () => {
  return (
    <Routes>
        <Route path='/' element={<App_Layout/>}>
            <Route index element={<Home/>}/>
            <Route path='about' element={<About/>}/>
            <Route path='contact' element={<Contact/>}/>
        </Route>
          <Route path='/success' element={<SuccessPage/>}/>
    </Routes>
  )
}

export default AppNavigation