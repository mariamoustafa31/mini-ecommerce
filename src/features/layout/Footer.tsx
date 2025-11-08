'use client'
import { motion } from 'framer-motion'
import { Mail, MapPinned, PhoneForwarded } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <footer className=' footer-section bg-gradient-to-br  from-[#696969] to-[#111111] pt-12 pb-8 text-white'>
    <div className=' mx-auto px-14'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
        {/* Column 1: Company Info */}
        <motion.div
        initial={{opacity:0 , y:100}}
        whileInView={{opacity:1 , y:0}}
        transition={{duration:0.6 , delay:0.2  }}
        viewport={{ amount:0.5, once:true}}
         className='space-y-6'>
          <h1 className='text-2xl font-bold mb-4 uppercase'>Verano</h1>
          <p className='text-sm'>Everything for Your Summer, Delivered.</p>
        </motion.div>
        {/* Column 2: Quick Links */}
        <motion.div
        initial={{opacity:0 , y:100}}
        whileInView={{opacity:1 , y:0}}
        transition={{duration:0.6 , delay:0.4  }}
        viewport={{ amount:0.5, once:true}}
        className='space-y-6'>
         <h1 className='text-2xl font-bold mb-4 uppercase'>Information</h1>
        <div>
          <ul className='space-y-2 text-sm'>
            <li>About</li>
            <li>Services</li>
            <li>Term and Conditions</li>
            <li>Best Price Guarantee</li>

          </ul>
        </div>
        </motion.div>
                {/* Column 3: Contact Info */}
        <motion.div
         initial={{opacity:0 , y:100}}
        whileInView={{opacity:1 , y:0}}
        transition={{duration:0.6 , delay:0.6  }}
        viewport={{ amount:0.5, once:true}}
        className='space-y-6'>

        
          <h1 className='text-2xl font-bold mb-4 uppercase'>Contact</h1>
                    <div className='space-y-4'>
            {/* Social Media Icons */}
            <p className='flex items-center  gap-4'>
               <PhoneForwarded /> +0123456789
            </p>
            <p className='flex items-center  gap-4'>
                <MapPinned />
             	203 Fake St. Mountain View, San Francisco, California, USA
              </p>
              <p className='flex items-center  gap-4'>
                 <Mail />
                 
info@yourdomain.com
              </p>
          </div>
        
      </motion.div>
    </div>
    </div>
    </footer>
  )
}

export default Footer