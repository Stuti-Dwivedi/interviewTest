import React from 'react'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Cards from './Cards.jsx'
import Profile from './Profile.jsx'

const App = () => {
  return (
   <>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Cards/>}/>
    <Route path='/profile/:id' element={<Profile/>}/>
   </Routes>
   </BrowserRouter>
   </>
  )
}

export default App
