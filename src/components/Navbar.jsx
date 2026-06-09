import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>

        <Link href="/mainlayout/about">About</Link>
        <Link href="/mainlayout/contact">Contact</Link>
        <Link href="/mainlayout/product">Product</Link>
        <Link href="/mainlayout/student">Student</Link>
   
    </div>
  )
}

export default Navbar