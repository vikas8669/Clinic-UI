import { Hospital, Menu, PhoneCall, X } from 'lucide-react'
import React, { useState } from 'react'



const navList = [

    { href: "#home", lable: "Home" },
    { href: "#services", lable: "Services" },
    { href: "#about", lable: "About" },
    { href: "#tips", lable: "Tips" },
    { href: "#book", lable: "Book Appointment" },
    { href: "#testimonial", lable: "Testimonial" },
]


const Header = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <div className='scroll-mt-20 bg-white shadow-xl sticky top-0 z-50'>
            <div className=' mx-auto flex items-center justify-between px-4 py-4 lg:px-8'>
                <div className='flex items-center space-x-2'>
                    <Hospital className='w-8 h-8 text-sky-800' />
                    <span className='text-xl font-bold text-sky-600'>Smile Dental Clinic</span>
                </div>
                <nav className='hidden md:flex space-x-6 text-gray-700 font-medium'>
                    {navList.map((link, index) => {
                        return <a href={link.href} key={index} className='hover:text-sky-600 transition'>{link.lable}</a>
                    })}
                </nav>
                <div className='hidden md:flex items-center space-x-2'>
                    <PhoneCall className='text-sky-600' />
                    <a href="#" className='bg-sky-600 text-white px-4 py-2 rounded-xl hover:bg-sky-700 transition text-sm'>
                        Book Appointment
                    </a>
                </div>
                <div className='md:hidden'>
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {
                            isMenuOpen ? <X className='text-gray-700' /> :
                                <Menu className='text-gray-700' />
                        }
                    </button>
                </div>
            </div>

            {
                isMenuOpen &&
                <div className='md:hidden bg-white border-t border-gray-200 shadow-xl px-4 py-4 space-y-3 text-gray-700 font-medium '>
                    {
                        navList.map((link, index) =>
                            <a
                                className='block hover:text-sky-600 transition'
                                href={link.href}
                                key={index}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.lable}
                            </a>
                        )
                    }
                </div>
            }
        </div>
    )
}

export default Header
