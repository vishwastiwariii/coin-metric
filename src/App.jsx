import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Coin from './pages/Coin/Coin'

function App() {

  return <div className='text-white min-h-screen bg-gray-900'>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/coin/:coinId' element={<Coin />}></Route>
    </Routes>
  </div>
}

export default App
