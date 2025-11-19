import React from 'react'
import notFound from "./../../assets/images/NotFound.webp"
import { Link } from 'react-router-dom'
const NotFound = () => {
  return (
    <main className='bg-[#8C52FE] h-screen flex flex-col justify-center items-center'>
      <img src={notFound} className='w-[600px]' alt="notFound" />
      <Link to="/" className='bg-white px-3 py-1 rounded-[8px] text-[18px]'>Home</Link>
    </main>
  )
}

export default NotFound
