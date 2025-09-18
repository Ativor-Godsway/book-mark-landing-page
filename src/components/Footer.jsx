import { useState } from 'react'
import facebookIcon from '../assets/images/icon-facebook.svg'
import twitterIcon from '../assets/images/icon-twitter.svg'

export default function Footer(){
    const [email, setEmail] = useState('')

    return(
        <main id='contact' className="h-[40hv] flex flex-col items-center bg-[hsl(231,69%,60%)] pt-7  text-white gap-4 " >
            <p>35,000+ already joined</p>
            <h4 className='text-2xl lg:text-3xl ' >
                Stay up-to-date on what we are doing </h4>
            <form className="flex flex-col gap-7 items-center w-[80vw] md:w-[400px] " 
                onSubmit={(e) => e.preventDefault() } >
                <input className='py-3 px-2 rounded-md w-[100%] text-black  '
                type="email" placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value) }  />
                <button type="submit" className='px-6 py-1 border text-white border-[hsl(0,94%,66%)] bg-[hsl(0,94%,66%)] hover:bg-white hover:text-[hsl(0,94%,66%)] rounded-md  ' >
                    Contact Us
                </button>
            </form>
            <div className="bg-[hsla(229,31%,21%,1)] w-[100%] flex flex-col items-center py-5 " >
                <h5 className="text-2xl" >Bookmark</h5>
                <nav className='w-[100%]' >
                    <ul className='flex flex-col items-center gap-2 mt-5 w-[100%]  ' >
                        <li className='hover:text-[hsl(0,94%,66%)] text-white ' > 
                            <a href="#home">Home</a></li>
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '> 
                            <a href="#features">Features</a></li>
 
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '>
                            <a href="#Download">Download</a></li>
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '>
                            <a href="#faqs">FAQs</a></li>
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '>
                            <a href="#contact">Contact</a></li>
                    </ul>
                </nav>
                <div className="flex justify-center items-center gap-20 mt-5 " >
                    <img src={facebookIcon} alt="Facebook Icon" />
                    <img src={twitterIcon} alt="Twitter Icon" />
                </div>
            </div>
        </main>
    )
}