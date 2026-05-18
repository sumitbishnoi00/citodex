import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination } from 'swiper/modules';

import Button from '../comman/Button'
import { sliderImages } from '../../utils/helper';
const Hero = () => {
    return (
        <section className='px-3 bg-midnight-blue pt-12.25 pb-11'>
            <div className='max-w-418.75 w-full mx-auto flex items-center justify-center gap-17.25 max-[1600px]:flex-wrap'>
                <div className='max-w-184.25 w-full flex flex-col min-[1600px]:pl-16 max-[1600px]:text-center max-[1600px]:items-center'>
                    <h1 className='font-extrabold lg:text-[78px] md:text-6xl sm:text-5xl text-[40px] leading-[133%] text-white mb-6.5'>Specialty Insurance with AI Precision</h1>

                    <p className='font-medium lg:text-[26px] md:text-[24px] sm:text-[22px] text-[20px] leading-[162%] text-white mb-15'>At Citodex, we harness the power of AI to redefine efficiency for brokers and insurers, eliminating antiquated manual processes and enabling seamless, precise data integration with unprecedented speed.</p>

                    <Button btn={"Request a Demo"} className={" md:w-61.25 w-52.5 md:h-17.5 h-14.5 border-none rounded-[22px] text-[22px] bg-bright-blue text-white hover:bg-white hover:text-bright-blue cursor-pointer transition-all duration-500"} />
                </div>

                <div className='max-w-217.25 w-full'>
                    <Swiper pagination={{ clickable: true}} modules={[Pagination]} className="hero-swiper">
                        {sliderImages.map((image, index) => (
                            <SwiperSlide key={index}>
                                <img
                                    src={image}
                                    alt="slide-image"
                                    className="w-full rounded-2xl border-[3px] object-center object-cover"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default Hero