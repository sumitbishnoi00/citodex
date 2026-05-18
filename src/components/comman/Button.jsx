import React from 'react'

const Button = ({btn, className}) => { 
  return (
    <button className={`border font-bold leading-[109%] ${className}`}>{btn}</button>
  )
}

export default Button