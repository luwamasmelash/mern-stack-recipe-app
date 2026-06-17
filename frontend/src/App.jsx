import React from 'react'
import { Registration } from './components/Registration'
import { Login } from './components/Login'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './components/Home'
import { Navbar } from './components/Navbar'
import { CreateRecipie } from './components/CreateRecipie'
import { SavedRecipie } from './components/SavedRecipie'
import { RecipieDetail } from './components/RecipieDetail'

export const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Registration />} />
        <Route path='/login' element={<Login />} />
        <Route path='/create-recipie' element={<CreateRecipie />} />
        <Route path='/saved-recipies' element={<SavedRecipie />} />
        <Route path='/recipie-detail/:id' element={<RecipieDetail />} />
      </Routes>
    </BrowserRouter>
  )
}