import React from 'react'
import Link from 'next/link'
const navbar = () => {
  return (
    <div>
      <Link href="/">home</Link>
      <Link href="/about">about</Link>
      <Link href="/contact">contact</Link>
    </div>
  )
}

export default navbar
