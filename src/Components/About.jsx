import React from 'react'
import doctor from '../assets/doctor.jpg'
import { FaUserMd } from "react-icons/fa";

const About = () => {
    return (
        <section id='about' className='scroll-m-20 py-20 bg-sky-50'>
            <div className='container mx-auto px-24 flex flex-col-reverse lg:flex-row items-center gap-12'>

                <div className='w-full lg:w-1/2 flex justify-center'>
                    <img className='w-100 lg:w-[500px] shadow-md rounded-full' src={doctor} alt="" />
                </div>
                <div className='w-full lg:w-1/2 space-y-6 text-center lg:text-left'>
                    <div className='flex items-center justify-center lg:justify-start space-x-2'>
                        <FaUserMd className='text-sky-600 w-7 h-7' />
                        <h2 className='text-3xl font-bold text-sky-900'>
                            About Our Clinic
                        </h2>
                    </div>
                    <p className='text-gray-700 text-lg leading-relaxed'>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Culpa neque doloremque quisquam cumque sit libero, nisi aliquid voluptate accusamus? Dolorum.
                    </p>
                    <p className='text-gray-700 text-lg leading-relaxed'>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptates ipsam amet odit quis in nemo totam. Nemo, placeat. Distinctio, doloribus.
                    </p>
                </div>
            </div>

        </section>
    )
}

export default About
