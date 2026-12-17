
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './Pages/Auth'
import Home from './user/Home'
import Footer from './Components/Footer'
import Dress from './user/Dress'
import DressDetails from './user/DressDetails'
import Dashboard from './admin/pages/Dashboard'
import AddCollection from './admin/pages/AddCollection'

function App() {
 

  return (
    <>
<Routes>
  <Route path='/register' element={<Auth insideRegister />} />
  <Route path='/login' element={<Auth/>} />

  {/* user */}

  <Route path='/' element={<Home/>}/>

  <Route path='/collection' element={<Dress/>}/>
  <Route path='/collection/:id' element={<DressDetails/>}/>

  {/* admin */}

 <Route path='/admindashboard' element={<Dashboard/>}/>
 <Route path='/admindadd' element={<AddCollection/>}/>




</Routes>

  <Footer/>

    </>
  )
}

export default App
