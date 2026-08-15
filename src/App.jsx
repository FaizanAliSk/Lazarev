import React from 'react'
import { Home } from '../Pages/Home'
import Navbar from '../Components/Navbar'

const App = () => {
  return (
    <div className='px-7 sm:px-8 md:px-12 lg:px-24 selection:bg-primary/40 selection:text-primary'>
      <Navbar />
      <Home />
    </div>
  )
}

export default App