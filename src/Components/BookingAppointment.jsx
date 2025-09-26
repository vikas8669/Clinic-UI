import React, { useState } from 'react';
import { FaChevronCircleRight, FaPhoneAlt  ,FaChevronRight, FaClock, FaTooth, FaUser, FaCalendarAlt } from "react-icons/fa";
import { GiToothbrush } from "react-icons/gi";

const BookingAppointment = () => {
    const [activeStep, setActiveStep] = useState(1);
    console.log(activeStep)
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        date: "",
        time: "",
        service: "General Checkup"
    });

    const services = [
        'General Checkup', 'Teeth Cleaning', 'Dental Filling',
        'Root Canal', 'Teeth Whitening', 'Orthodontic Consultation'
    ];

    const availableTimes = ['9:00 AM', "10:00 AM", '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => setActiveStep(prev => prev + 1);
    
    const prevStep = () => setActiveStep(prev => prev - 1);

    return (
        <div id='book' className='scroll-mt-20 min-h-screen bg-gradient-to-br from-sky-50 to-sky-50 py-12 px-4'>
            <div className='max-w-4xl mx-auto'>
                <div className='text-center mb-12'>
                    <h1 className='text-4xl font-bold text-gray-800 mb-3'>Book Your Perfect Smile</h1>
                    <p className='text-lg text-gray-600'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, ratione.
                    </p>
                </div>

                {/* Progress Steps */}
                <div className='mb-12'>
                    <div className='relative'>
                        <div className='absolute top-1/2 left-0 right-0 h-2 bg-gray-100 rounded-full z-0'></div>
                        <div className='absolute top-1/2 left-0 h-2 bg-sky-400 rounded-full z-10 transition-all duration-500'
                             style={{ width: `${(activeStep - 1) * 50}%` }}></div>
                        <div className='flex justify-between relative z-20 px-2'>
                            {[1, 2, 3].map((step) => (
                                <div key={step} onClick={() => activeStep > step && setActiveStep()}
                                     className='flex flex-col items-center cursor-pointer'>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2
                                        ${activeStep >= step ? 'bg-sky-500 text-white border-sky-500' : 'text-gray-400 border-gray-300'}`}>
                                        {activeStep > step ? '✓' : step}
                                    </div>
                                    <span className={`text-xs mt-2 font-medium ${activeStep >= step ? 'text-sky-600' : 'text-gray-400'}`}>
                                        {['Your Info', 'Schedule', 'Confirm'][step - 1]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className='bg-white rounded-3xl shadow-xl overflow-hidden'>
                    {/* Step 1 */}
                    {activeStep === 1 && (
                        <div className='p-8'>
                            <h2 className='text-2xl font-bold text-gray-800 flex items-center mb-6'>
                                <FaUser className='mr-3 text-sky-500' /> Personal Information
                            </h2>
                            <div className='space-y-9'>
                                <div className='relative'>
                                    <input type="text" name='name' value={formData.name}
                                           placeholder='Full Name' onChange={handleInput} required
                                           className='w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-sky-500 outline-none' />
                                    <FaUser className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400' />
                                </div>
                                <div className='relative'>
                                    <input type="text" name='phone' value={formData.phone}
                                           placeholder='Phone Number' onChange={handleInput} required
                                           className='w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-sky-500 outline-none' />
                                    <FaPhoneAlt   className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400' />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2 */}
                    {activeStep === 2 && (
                        <div className='p-8'>
                            <h2 className='text-2xl font-bold text-gray-800 mb-6 flex items-center'>
                                <FaCalendarAlt className='mr-3 text-sky-500' /> Appointment Details
                            </h2>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <div className='relative'>
                                    <input type="date" name="date" value={formData.date} onChange={handleInput}
                                           className='w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-sky-500 outline-none'
                                           min={new Date().toISOString().split('T')[0]} required />
                                    <FaCalendarAlt className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400' />
                                </div>
                                <div className='relative'>
                                    <select name="time" value={formData.time} onChange={handleInput}
                                            className='w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-sky-500 outline-none' required>
                                        <option value="">Select Time</option>
                                        {availableTimes.map((time) => (
                                            <option key={time} value={time}>{time}</option>
                                        ))}
                                    </select>
                                    <FaClock className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400' />
                                </div>
                                <div className='relative md:col-span-2'>
                                    <select name="service" value={formData.service} onChange={handleInput}
                                            className='w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-sky-500 outline-none' required>
                                        {services.map((service, i) => (
                                            <option key={i} value={service}>{service}</option>
                                        ))}
                                    </select>
                                    <FaTooth className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400' />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3 */}
                    {activeStep === 3 && (
                        <div className='p-8 text-center'>
                            <div className='inline-flex items-center justify-center bg-sky-100 p-6 rounded-full mb-6'>
                                <GiToothbrush className='text-4xl text-sky-500' />
                            </div>
                            <h2 className='text-2xl font-bold text-gray-800 mb-4'>Confirm Your Appointment</h2>
                            <div className='bg-sky-50 rounded-xl p-6 mb-8 text-left max-w-md mx-auto'>
                                {[
                                    ['Name', formData.name],
                                    ['Phone', formData.phone],
                                    ['Date', formData.date],
                                    ['Time', formData.time],
                                    ['Service', formData.service]
                                ].map(([label, value]) => (
                                    <div key={label} className='flex justify-between py-2 border-b border-sky-100'>
                                        <span className='text-gray-600'>{label}:</span>
                                        <span className='font-medium'>{value}</span>
                                    </div>
                                ))}
                            </div>
                            <button className='w-full max-w-xs py-4 bg-sky-500 text-white font-bold rounded-xl hover:shadow-xl transition transform hover:scale-105'>
                                Confirm And Book Appointment
                            </button>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className='px-8 pb-8 flex justify-between'>
                        {activeStep > 1 && (
                            <button onClick={prevStep}
                                    className='px-6 py-3 text-gray-600 font-medium rounded-lg hover:bg-gray-100 transition'>
                                Back
                            </button>
                        )}
                        {activeStep < 3 && (
                            <button onClick={nextStep}
                                    className='ml-auto px-6 py-3 bg-sky-500 text-white font-medium rounded-lg hover:bg-sky-600 transition flex items-center'>
                                Next <FaChevronRight className='ml-2' />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingAppointment;
