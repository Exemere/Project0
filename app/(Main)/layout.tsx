import React from 'react'
import Footer from './Footer/page'
import Navbar from './Navbar/page'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div> 
    <Navbar />
    {children}
    <Footer />
    </div>
  )
}

export default layout
