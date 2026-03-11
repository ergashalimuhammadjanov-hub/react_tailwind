import React from 'react'
import { Link } from "react-router-dom"

function Home() {
    return (
        <div className='body bg-black'>
            <header>
                <nav className='bg-[url(/imgs/Hero.png)] h-screen bg-center bg-no-repeat bg-cover'>
                    <div className="container">
                        <div className="nav flex justify- items-center gap-52.5">
                            <img src="/imgs/Logo.svg" alt="" />
                            <ul className="flex text-white justify-between p-6.25 w-165 items-center ">
                                <li className="cursor-pointer text-red-600 bg-white/30 rounded p-1.5">
                                    <Link to="/">Home</Link>
                                </li>

                                <li className="cursor-pointer">
                                    <Link to="/about" className='hover:bg-orange-400 duration-300 rounded p-1.5'>About</Link>
                                </li>
                                <li><a href="">Services</a></li>
                                <li><a href="">Blog</a></li>
                                <li><a href="">Careers</a></li>
                                <li><a href="">Contact</a></li>
                            </ul>
                        </div>
                        <div className="navtxt relative">
                            <div className="socials flex gap-3 flex-col items-center absolute z-50 -left-17.5">
                                <img className='cursor-pointer hover:scale-110 duration-300' src="/imgs/Twitter.svg" alt="" />
                                <img className='cursor-pointer hover:scale-110 duration-300' src="/imgs/Facebook.png" alt="" />
                                <img className='cursor-pointer hover:scale-110 duration-300' src="/imgs/LinkedIn.svg" alt="" />
                                <img className='cursor-pointer hover:scale-110 duration-300' src="/imgs/Instagram.svg" alt="" />
                            </div>
                            <h1 className='text-white text-[105px] font-extrabold w-137.5 h-71.25 tracking-[-7.2px] leading-23.75 mt-30'>More than
                                just a design
                                agency</h1>
                            <button className='bg-[#F5900D] text-white mt-20 px-12 py-4 text-xl font-extrabold cursor-pointer flex items-center justify-center'>
                                Discover More
                            </button>
                        </div>
                    </div>
                </nav>
                <div className="hero">
                    <div className="container">
                        <div className="ncards flex gap-7.5 my-35 items-center">
                            <div className="hbox1 bg-[url(/imgs/creative.png)] w-100 h-75 relative ">
                                <img className='absolute bottom-19 right-10 z-10 ' src="/imgs/sun.svg" alt="" />
                                <p className='bg-[rgba(16,16,16,0.9)] w-90 flex items-center justify-center h-19 text-white absolute bottom-7 mx-auto left-5'>
                                    Creative Agency
                                </p>
                            </div>
                            <div className="hbox1 bg-[url(/imgs/eork.png)] w-100 h-75 relative ">
                                <img className='absolute bottom-19 right-10 z-10 ' src="/imgs/sun.svg" alt="" />
                                <p className='bg-[rgba(16,16,16,0.9)] w-90 flex items-center justify-center h-19 text-white absolute bottom-7 mx-auto left-5'>
                                    Quality Work
                                </p>
                            </div>
                            <div className="hbox1 bg-[url(/imgs/team.png)] w-100 h-75 relative">
                                <img className='absolute bottom-19 right-10 z-10 ' src="/imgs/sun.svg" alt="" />
                                <p className='bg-[rgba(16,16,16,0.9)] w-90 flex items-center justify-center h-19 text-white absolute bottom-7 mx-auto left-5'>
                                    Professional Team
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            <main>
                <section>
                    <div className="container mx-auto flex items-center justify-between gap-24">
                        <img src="/imgs/Left Side.svg" alt="" className='grayscale' />
                        <div className="txt max-w-150">
                            <p className='text-[rgba(93,93,93,1)] font-medium size-3.5 w-34.75 mb-12 flex'>About The Agency</p>
                            <h1 className='font-extrabold text-[50px] w-145 text-white mb-4'>
                                We’re Top Notch & Best
                                <span className='text-[rgba(245,144,13,1)]'> Web Design & SEO </span>
                                Agency
                            </h1>
                            <p className='text-[rgba(245,144,13,1)] w-135 mb-12'>Lorem ipsum dolor sit amet consectetur. Metus vitae a aenean mi aenean nulla elementum eget viverra. Tellus phasellus velit aliquam.</p>
                            <p className='text-[rgba(93,93,93,1)]'>Lorem ipsum dolor sit amet consectetur. Sagittis dignissim et tortor sem. Ut tempor velit magna aliquet dignissim in purus molestie congue. Imperdiet sit ante urna massa eu. Massa magna pellentesque rhoncus ornare ut. Ullamcorper varius.</p>
                            <button className='bg-[#F5900D] text-white mt-20 px-12 py-4 text-xl font-extrabold cursor-pointer flex items-center justify-center'>
                                Discover More
                            </button>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="container">
                        <img className='mt-20' src="/imgs/Slider.svg" alt="" />
                        <img src="/imgs/Video.svg" className='mt-20' alt="" />
                    </div>
                </section>

                <section>
                    <div className="container">
                        <p className='flex justify-center text-[rgba(93,93,93,1)] font-medium text-[17px] mb-7'>What We’re Offering</p>
                        <h1 className='flex justify-center mx-auto text-center font-extrabold text-[50px] text-white w-153.5 mb-15 '>Services We’re Providing
                            To Our Customers</h1>
                        <div className="cardss flex justify-between items-center gap-7 mb-20">
                            <div className="box bg-[rgba(16,16,16,1)] w-72.5 h-77 p-9">
                                <img src="/imgs/Service Image.png" alt="" className='mb-5 ' />
                                <h2 className='text-white w-37.5 font-extrabold text-[18px] mb-4'>Website
                                    Development</h2>
                                <p className='text-[rgba(93,93,93,1)] font-medium text-[14px] w-47.5 mb-5'>Lorem ipsum dolor sit amet consectetur. Sit lobortis.</p>
                                <img src="/imgs/Divider.png" alt="" />
                            </div>
                            <div className="box bg-[rgba(16,16,16,1)] w-72.5 h-77 p-9">
                                <img src="/imgs/Service Image.svg" alt="" className='mb-5 ' />
                                <h2 className='text-white w-17.5 font-extrabold text-[18px] mb-4'>SEO
                                    Services</h2>
                                <p className='text-[rgba(93,93,93,1)] font-medium text-[14px] w-47.5 mb-5'>Lorem ipsum dolor sit amet consectetur. Sit lobortis.</p>
                                <img src="/imgs/Divider.png" alt="" />
                            </div>
                            <div className="box bg-[rgba(16,16,16,1)] w-72.5 h-77 p-9">
                                <img src="/imgs/Service Image (1).svg" alt="" className='mb-5 ' />
                                <h2 className='text-white w-37.5 font-extrabold text-[18px] mb-4'>Social Media
                                    Marketing</h2>
                                <p className='text-[rgba(93,93,93,1)] font-medium text-[14px] w-47.5 mb-5'>Lorem ipsum dolor sit amet consectetur. Sit lobortis.</p>
                                <img src="/imgs/Divider.png" alt="" />
                            </div>
                            <div className="box bg-[rgba(16,16,16,1)] w-72.5 h-77 p-9">
                                <img src="/imgs/Service Image (2).svg" alt="" className='mb-5 ' />
                                <h2 className='text-white w-37.5 font-extrabold text-[18px] mb-4'>Google Ads
                                    Management</h2>
                                <p className='text-[rgba(93,93,93,1)] font-medium text-[14px] w-47.5 mb-5'>Lorem ipsum dolor sit amet consectetur. Sit lobortis.</p>
                                <img src="/imgs/Divider.png" alt="" />
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="container mx-auto flex items-center justify-between gap-5 bg-[url(/imgs/Testimonials.png)]">
                        <img src="/imgs/Testimonial Image & Quote.svg" alt="" className='grayscale' />
                        <div className="txt items-center">
                            <p className='text-[rgba(93,93,93,1)] font-light text-[30px] w-238 mb-4 '>Lorem ipsum dolor sit amet consectetur. Eget ultricies ut sit velit magna dolor porttitor magna fringilla. Volutpat est in arcu tristique commodo senectus sagittis leo lacus. Ullamcorper et fringilla eget fusce. Volutpat lectus eu.</p>
                            <h1 className='text-white font-extrabold text-[24px]'>Wade Warrens <span className='text-[rgba(245,144,13,1)] font-medium text-[13px]'>Azure Data Engineering</span></h1>
                        </div>
                    </div>
                </section>
                <section className='mb-50'>
                    <div className="container ">
                        <p className='flex justify-center text-[rgba(93,93,93,1)] font-medium text-[17px] mb-7'>Our Recent Posts</p>
                        <h1 className="text-center mx-auto font-extrabold text-[50px] text-white w-153.5 mb-15">
                            Our Latest <span className="text-[rgba(245,144,13,1)]">News & Articles</span> From The Blog
                        </h1>

                        <div className="cards flex items-center gap-10 justify-center">
                            <div className="card relative w-100">
                                <img className='mb-4 grayscale' src="/imgs/Blog Image.png" alt="" />
                                <img className='absolute bottom-45 right-7' src="/imgs/Date.svg" alt="" />
                                <img src="/imgs/Blog Stats.svg" alt="" className='mb-5' />
                                <p className='text-white w-100 font-extrabold text-[24px]'>Lorem ipsum dolor sit amet consectetur</p>
                                <img className='mt-7' src="/imgs/Divider (1).png" alt="" />
                            </div>
                            <div className="card relative w-100">
                                <img className='mb-4 grayscale' src="/imgs/Blog Image.png" alt="" />
                                <img className='absolute bottom-45 right-7' src="/imgs/Date.svg" alt="" />
                                <img src="/imgs/Blog Stats.svg" alt="" className='mb-5' />
                                <p className='text-white w-100 font-extrabold text-[24px]'>Lorem ipsum dolor sit amet consectetur</p>
                                <img className='mt-7' src="/imgs/Divider (1).png" alt="" />
                            </div>
                            <div className="card relative w-100">
                                <img className='mb-4 grayscale' src="/imgs/Blog Image.png" alt="" />
                                <img className='absolute bottom-45 right-7' src="/imgs/Date.svg" alt="" />
                                <img src="/imgs/Blog Stats.svg" alt="" className='mb-5' />
                                <p className='text-white w-100 font-extrabold text-[24px]'>Lorem ipsum dolor sit amet consectetur</p>
                                <img className='mt-7' src="/imgs/Divider (1).png" alt="" />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer className='bg-[#101010] pb-22'>
                <div className="container">
                    <div className="marketing flex justify-between p-8 mb-5">
                        <img src="/imgs/Logo (1).svg" alt="" />
                        <img src="/imgs/Socials.svg" alt="" />
                    </div>
                    <img src="/imgs/Divider (2).png" alt="" className='mb-25' />
                    <div className=" flex justify-between">
                        <div className="">
                            <p className='font-normal text-[24px] text-[rgba(93,93,93,1)]'>Let’s start working together</p>
                            <h1 className='font-extrabold text-[60px] text-white mb-5'>info@stylusmarketing.ca</h1>
                        </div>
                        <div className="uls">
                            <ul>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'><a className=' py-5.5' href="">Home</a></li>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'><a className=' py-5.5' href="">About Us</a></li>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'><a className=' py-5.5' href="">Services</a></li>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'><a className=' py-5.5' href="">Hiring</a></li>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'><a className=' py-5.5' href="">Our Blog</a></li>
                            </ul>
                        </div>
                        <div className="ull">
                            <ul>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'>Website Development</li>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'>SEO Services</li>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'>Social Media Marketing</li>
                                <li className='mb-2.5 text-[rgba(93,93,93,1)]'>Google Ads Management</li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex justify-between mt-10">
                        <p className='text-white'>© Copyright 2023 by Stylus Marketing</p>
                        <div className="bnts bg-[rgba(255,255,255,1)] w-97 h-16 rounded-xl flex justify-between">
                            <input className='px-3 font-normal text-[16px] outline-none ' type="text" placeholder='Enter your email to subscribe' />
                            <button className='bg-[rgba(245,144,13,1)] p-5.5 font-extrabold text-[16px] cursor-pointer hover:bg-amber-600 text-white rounded-r-[10px] duration-300 '>Subscribe</button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home