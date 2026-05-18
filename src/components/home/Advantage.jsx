import React from 'react'
import Heading from '../comman/Heading'
import Para from '../comman/Para'
import Button from '../comman/Button'
import { CARD_DATA } from '../../utils/helper'

const Advantage = () => {
    return (
        <section className='px-3 py-20 lg:py-40'>
            <div className='max-w-382.75 w-full mx-auto flex flex-col lg:flex-row lg:justify-between max-lg:justify-center max-lg:items-center gap-10'>
                <div className='max-w-139 w-full flex flex-col mt-10 max-lg:items-center max-lg:justify-center'>
                    <Heading heading={"The Citodex Advantage"} className={"leading-[142%] mb-6.5 max-lg:text-center text-Eerie-black"} />
                    <Para para={"Citodex isn't just another tool; it's your strategic partner in navigating the complexities of specialty insurance with AI-driven clarity and speed. We empower you to."} className={"max-w-133.25 mb-12.5 text-charcoal-graynpm text-center lg:text-start mx-auto lg:mx-0"} />
                    <Button btn={"Explore the Platform"} className={"md:w-70.5 w-60  sm:h-17.5 h-15 border rounded-[22px] border-bright-blue text-bright-blue hover:text-white hover:bg-bright-blue transition-all duration-500 cursor-pointer text-[22px] mx-auto lg:mx-0"} />
                </div>

                <div className='max-w-216 w-full flex flex-col items-center justify-center'>
                    {CARD_DATA.map((item, index) => (
                        <div key={index} className='p-6 sm:p-10 lg:p-15 border-none rounded-xl flex flex-col sm:flex-row gap-6 sm:gap-12.5 w-full'>
                            <div className='w-21 h-21 border-none rounded-[10px] bg-midnight-blue flex items-center justify-center shrink-0'>
                                <img src={item.Image} alt='card-img' />
                            </div>
                            <div className='flex flex-col gap-4.5 text-start'>
                                <h2 className='max-w-118 font-semibold text-[28px] lg:text-[34px] leading-[100%] text-eerie-black'>{item.heading}</h2>
                                <p className='max-w-152.5 font-normal text-[18px] leading-[178%] text-charcoal-graynpm'>{item.pra}</p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Advantage