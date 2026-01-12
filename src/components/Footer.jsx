import React from 'react'
import { SlSocialInstagram } from "react-icons/sl";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FaGithub } from "react-icons/fa";
import Logo from '../components/images/logo.jpeg'

const Footer = () => {
  return (
    <div className=' bg-gray-100 py-8'>
        <h2 className='text-center'>Mahak Padlaya © 2026</h2>
        <div className='flex justify-center items-center'>
        <img src={Logo} alt='Brand_Logo' className='w-28 sm:w-28 md:w-54 lg:w-56 xl:w-56 mt-3 mb-1 h-auto '/>
        </div>
        <div className='flex justify-center items-center mt-6'>
            {/* <span className='mr-6 text-xl text-cyan-700'><a href=''><SlSocialInstagram/> </a></span> */}
            <span className='mr-6 text-2xl text-cyan-700'> <a href='https://www.linkedin.com/in/mahak-padlaya22/'> <FaLinkedinIn/></a></span>
            <span className='mr-6 text-xl text-cyan-700'><a href='mailto:padlayamahak@gmail.com' target='blank'> <SiGmail/></a></span>
            <span className='text-xl text-cyan-700'> <a href='https://github.com/Mahakpadlaya'> <FaGithub/></a></span>
        </div>
    </div>
  )
}

export default Footer
