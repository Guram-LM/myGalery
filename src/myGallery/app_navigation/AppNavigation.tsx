import { Route, Routes } from 'react-router-dom'
import About from '../pages/about/About'
import Contact from '../pages/contact/Contact'
import Home from '../pages/home/Home'
import App_Layout from '../pages/App_Layout'
import SuccessPage from '../pages/SuccessPage/SuccessPage'
import Foto from '../pages/foto/Foto'
import ErrorPage404 from '../pages/erro/ErrorPage'

const AppNavigation = () => {
  return (
    <Routes>
        <Route path='/' element={<App_Layout/>}>
            <Route index element={<Home/>}/>
            <Route path='about' element={<About/>}/>
            <Route path='contact' element={<Contact/>}/>
            <Route path='foto/:id' element={<Foto/>}/>
        </Route>
          <Route path='/success' element={<SuccessPage/>}/>
          <Route path='/ErrorPage404' element={<ErrorPage404/>}/>
          
    </Routes>
  )
}

export default AppNavigation