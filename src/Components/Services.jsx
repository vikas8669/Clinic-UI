import React from 'react'
import { FaSmileBeam, FaTooth, FaXRay,  } from "react-icons/fa";
import { GiTooth } from "react-icons/gi";

import {motion}  from 'framer-motion'

const services = [
    {
        icon: <FaTooth className='w-10 h-10 text-sky-500' />,
        title: "Chomprehensive Dental Exam",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
    {
        icon: <GiTooth className='w-10 h-10 text-sky-500' />,
        title: "Professonal Teeth Cleaner",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
    {
        icon: <FaSmileBeam className='w-10 h-10 text-sky-500' />,
        title: "Chomprehensive Dental Exam",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
    {
        icon: <FaXRay className='w-10 h-10 text-sky-500' />,
        title: "Chomprehensive Dental Exam",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
]

const Services = () => {
    return (
        <section id='services' className='scroll-m-20 py-20 bg-gradient-to-br from-white to-sky-50'>

            <div className='container mx-auto px-4'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl  font-bold text-sky-900 mb-4 '>Our Dental Services</h2>
                    <p className='text-gray-600 max-w-2xl mx-auto'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod voluptatum earum ipsa ducimus vel voluptate quisquam eaque adipisci maiores aliquid!
                    </p>
                </div>
                <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                 {
                    services.map( (services , index) => (
                        <motion.div key={index} className='bg-white rounded-3xl p-6 shadow-md hover:shadow-lg trsansition-all border border-sky-100 hover:border-sky-300'
                        whileHover={{scale:1.05}}
                        transition={{type:"spring", stiffness:300}}
                        >

                        <div className='flex items-center justify-center mb-4'>
                         {
                            services.icon
                         }
                        </div>
                        <h3 className='text-lg font-semibold text-sky-800 mb-2'>{services.title}</h3>
                        <p className='text-gray-600 text-sm text-center'>{services.des}</p>
                        </motion.div>

                    ))
                 }
                </div>
            </div>

        </section>
    )
}

export default Services
