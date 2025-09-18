import logo from '../assets/images/logo-bookmark.svg'
import hamburgerIcon from '../assets/images/icon-hamburger.svg'
import close from '../assets/images/icon-close.svg'
import { useState } from 'react'

export default function Header(){
    const [showMenu , setShowMenu] = useState(false)

    return(
        <header className='flex py-5 px-7 justify-between items-center w-[100vw] md:px-10 lg:20 fixed' >
            <img src={logo} alt="logo" />
            <div className='hidden  md:flex items-center gap-10 ' >
                <nav  >
                    <ul className='flex gap-4 ' >
                        <li className='hover:text-[hsl(0,94%,66%)] text-gray-500 ' > 
                            <a href="#home">Home</a></li>
                        <li className='hover:text-[hsl(0,94%,66%)] text-gray-500 '> 
                            <a href="#features">Features</a></li>
                        <li className='hover:text-[hsl(0,94%,66%)] text-gray-500 '>
                            <a href="#Download">Download</a></li>
                        <li className='hover:text-[hsl(0,94%,66%)] text-gray-500 '>
                            <a href="#faqs">FAQs</a></li>
                        <li className='hover:text-[hsl(0,94%,66%)] text-gray-500 '>
                            <a href="#contact">Contact</a></li>
                    </ul>
                </nav>
                <button className='px-6 py-1 border text-white border-[hsl(0,94%,66%)] bg-[hsl(0,94%,66%)] hover:bg-white hover:text-[hsl(0,94%,66%)] rounded-md  ' >
                    LOGIN </button>
            </div>
            <img className='block md:hidden '
            onClick={() => setShowMenu(!showMenu) }
            src={hamburgerIcon} alt="Hambuger Icon" />
            {showMenu && 
             <div className='absolute bg-[hsla(229,31%,21%,1)] bottom-0 top-0 left-0 right-0  m-auto flex flex-col items-center gap-10 pT-5 px-10 md:hidden z-10 ' >
                <div className='flex justify-between w-[100%] py-5 ' >
                    <h2 className='text-white text-2xl ' >BOOKMARK</h2>
                    <img 
                    src={close} alt="close logo" 
                    onClick={() => setShowMenu(!showMenu) }/>
                </div>
                <nav className='w-[100%]' >
                    <ul className='flex flex-col items-center gap-4 w-[100%]  ' >
                        <hr className='w-[100%] border-t-1 border-[#807f7f] max-w-xl ' />
                        <li className='hover:text-[hsl(0,94%,66%)] text-white bo ' > 
                            <a href="#home">Home</a></li>
                        <hr className='w-[100%] border-t-1 border-[#807f7f] max-w-xl '/>
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '> 
                            <a href="#features">Features</a></li>
                        <hr className='w-[100%] border-t-1 border-[#807f7f] max-w-xl' />
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '>
                            <a href="#Download">Download</a></li>
                        <hr className='w-[100%] border-t-1 border-[#807f7f] max-w-xl' />
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '>
                            <a href="#faqs">FAQs</a></li>
                        <hr className='w-[100%] border-t-1 border-[#807f7f] max-w-xl' />
                        <li className='hover:text-[hsl(0,94%,66%)] text-white '>
                            <a href="#contact">Contact</a></li>
                        <hr className='w-[100%] border-t-1 border-[#807f7f] max-w-xl' />
                    </ul>
                </nav>
                <button className='px-6 py-1 border text-white border-[hsl(0,0%,100%)]  hover:bg-white hover:text-[hsl(229,31%,21%)] rounded-md  ' >
                    LOGIN </button>
             </div>
            }
        </header>
    )
}