import { CalendarCheck } from 'lucide-react'
import img from '../assets/img3.jpg'
const Hero = () => {
    return (
        
            <section id='home' className='scroll-m-20 bg-sky-50 py-16'>
                <div className='flex justify-between items-center container mx-auto px-20 flex-col-reverse lg:flex-row gap-10 '>
                    <div className='max-w-xl text-center lg:text-left space-y-6 '>
                        <h1 className='text-xl sm:text-4xl lg:text-5xl font-bold text-sky-900 leading-light'>
                            Brighten Your Smile <br />
                            Whit Expret Dental Care
                        </h1>
                        <p className='text-gray-700 text-sm lg:text-lg'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta reiciendis deserunt optio temporibus? Neque et nemo minima atque sint iure veritatis voluptas.
                        </p>
                        <a href="#"
                        className='inline-flex items-center bg-sky-600 text-white px-3 py-1 sm:px-6 sm:py-3 rounded-xl hover:bg-sky-700 transition text-base font-medium'>
                            <CalendarCheck className='w-5 h-5 mr-2' />
                            Book Appointment
                        </a>
                    </div>
                    <div className='flex justify-center'>
                      <img 
                      className='w-150 lg:w-[530px] rounded-4xl' 
                       src={img} alt="" />
                    </div>
                </div>
            </section>
        
    )
}

export default Hero
