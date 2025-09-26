import React, { useState } from 'react'
import { FaTooth, FaSmile, FaShieldAlt } from "react-icons/fa";
import { GiToothbrush, GiWaterDrop } from "react-icons/gi";


const tips = [
    {
        icon: <GiToothbrush className='w-10 h-10 text-blue-500' />,
        title: "Proper Brushing Technique",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
    {
        icon: <FaTooth className='w-10 h-10 text-pink-500' />,
        title: "Cavity Prevention",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
    {
        icon: <GiWaterDrop className='w-10 h-10 text-amber-500' />,
        title: "Gum Care",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
    {
        icon: <FaShieldAlt className='w-10 h-10 text-emerald-500' />,
        title: "Tooth Protection",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
    {
        icon: <FaSmile className='w-10 h-10 text-sky-500' />,
        title: "Regular Checkups",
        des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, repellendus."
    },
]


const Tips = () => {

    const [activeTip, setActiveTip] = useState(0)

    return (
        <section id='tips' className='scroll-mt-20 max-w-6xl mx-auto px-4 py-12'>
            <div className='text-center mb-12'>
                <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-3'> Dental Care Tips</h2>
                <p className='text-lg text-gray-600 max-w-2xl mx-auto'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Impedit?</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-5 gap-4 mb-8'>
                {
                    tips.map((tips, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTip(index)}
                            className={`p-4 rounded-xl transition-all duration-300 flex felx-col items-center ${activeTip === index ?
                                ' bg-white shadow-lg border-b-4 border-sky-400'
                                :
                                'bg-gray-100 hover:bg-blue-200'
                                }`}
                        >

                            <div className='mb-2'> {tips.icon} </div>
                            <h3 className='font-medium text-gray-800 text-sm md:text-base'>{tips.title}</h3>
                        </button>
                    ))
                }
            </div>

            <div className='bg-gradient-to-r from-sky-50 to-blue-100 rounded-2xl p-8 shadow-sm'>
                <div className='flex flex-col md:flex-row items-center gap-6 '>
                    <div className='flex-shrink bg-white p-6 rounded-xl shadow-md '>
                        {
                            tips[activeTip].icon
                        }
                    </div>
                    <div>
                        <h3 className='text-2xl font-bold text-gray-800 mb-3'>{tips[activeTip].title}</h3>
                        <p className='text-gray-600 text-lg leading-relaxed'>{tips[activeTip].des}</p>
                    </div>
                </div>

            </div>

            <div className='mt-8 flex justify-center'>
            <div className=' flex space-x-2'>
                {
                    tips.map( (_, index) => (
                        <button
                        key={index}
                        onClick={() => setActiveTip(index)}
                        className={`w-3 h-3 rounded-full transition-all ${activeTip === index ?
                        'bg-sky-500 w-6'
                        :
                        'bg-gray-300'
                        }`}aria-label={`Go to tip ${index + 1}`}
                        >

                        </button>
                    ))
                }
            </div>

            </div>

        </section>
    )
}

export default Tips
