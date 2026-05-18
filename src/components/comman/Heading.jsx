import React from 'react'

const Heading = ({heading, className}) => {
  return (
    <h2 className={`font-extrabold lg:text-[52px] md:text-[42px] sm:text-4xl text-3xl text-Eerie-black ${className}`}>{heading}</h2>
  )
}

export default Heading