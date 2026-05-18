import React from 'react'

const Para = ({para, className}) => {
  return (
    <p className={`font-normal md:text-2xl sm:text-[18px] text-[16px] leading-[167%] text-charcoal-gray ${className}`}>{para}</p>
  )
}

export default Para