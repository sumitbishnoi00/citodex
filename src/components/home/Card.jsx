import React from 'react'
import Heading from '../comman/Heading'
import Para from '../comman/Para'
import { CARDS_DATA } from '../../utils/helper'

const Card = () => {
    return (
        <section className='px-3 py-25 mt-40 bg-light-gray-blue'>
            <div className='max-w-382.5 w-full mx-auto flex flex-col items-center justify-center text-center'>
                <Heading heading={"Why choose Citodex"} className={"leading-[137%] mb-6.5"} />
                <Para para={"Our objective is to become the epitome of professionalism and reliability in the specialty insurance sector, empowering our partners to elevate their focus from administrative burdens to strategic innovation."} className={"max-w-247.75 text-charcoal-graynpm"} />

                <div className='grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-7.5 items-center justify-center mt-15'>
                    {CARDS_DATA.map((item, index) => (
                        <div key={index} className='min-h-88.5 border-none bg-white rounded-xl pt-8 pb-10 px-11.25 text-center flex flex-col items-center justify-center'>
                            <img className='w-20 h-[65.27px]' src={item.Image} alt='card-img' />

                            <h2 className='font-bold text-[26px] leading-[169%] text-eerie-black mt-[28.73px] mb-4'>{item.heading}</h2>
                            
                            <p className='font-normal text-[18px] leading-[178%] text-charcoal-graynpm'>{item.pra}</p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Card