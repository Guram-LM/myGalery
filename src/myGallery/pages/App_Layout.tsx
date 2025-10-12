import { Outlet } from 'react-router-dom'
import Header from '../components/header/Header'


const App_Layout = () => {
  return (
    <main>
        <Header/>
        <Outlet/>
    </main>
  )
}

export default App_Layout