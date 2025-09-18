import { useState } from "react"
import tab1icon from '../assets/images/illustration-features-tab-1.svg'
import tab2Icon from '../assets/images/illustration-features-tab-2.svg'
import tab3Icon from '../assets/images/illustration-features-tab-3.svg'

export default function Features(){
    const [feature , setFeature ] = useState('tab-1')
    const [activeBtn ,setActiveBtn ] = useState('tab-1')

    const handleClick = (buttonName) => {
        setActiveBtn(buttonName)
        setFeature(buttonName)
    }

    return(
        <main id="features" className="flex flex-col items-center gap-5 p-7 " >
            <h2 className="text-3xl" >Features</h2>
            <p className='text-center text-[#5c5b5b] mb-5 md:w-[60%] m-auto '>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus neque vitae voluptates iusto sunt libero possimus laborum voluptatem, </p>
            <div className="flex flex-col  w-[100%] md:flex-row justify-between "  >
                <hr className="md:hidden"/>
                <button className={`hover:text-[hsl(0,94%,66%)] pt-5 w-[50vw] my-0 mx-auto pb-3 text-gray-500 border border-b-4 border-transparent ${activeBtn === 'tab-1'? 'border-b-[hsl(0,94%,66%)] text-black ' : '' }  `}
                    onClick={() => handleClick('tab-1')} >
                    Simple Bookmarking
                </button>
                <hr className="md:hidden" />
                <button className={`hover:text-[hsl(0,94%,66%)]  pt-5 w-[50vw] my-0 mx-auto pb-3 text-gray-500 border border-b-4 border-transparent ${activeBtn === 'tab-2'? 'border-b-[hsl(0,94%,66%)] text-black ' : '' }  `}
                    onClick={() => handleClick('tab-2')} >
                    Speedy Searching
                </button>
                <hr className="md:hidden" />
                <button className={`hover:text-[hsl(0,94%,66%)]  pt-5 w-[50vw] my-0 mx-auto pb-3 text-gray-500 border border-b-4 border-transparent ${activeBtn === 'tab-3'? 'border-b-[hsl(0,94%,66%)] text-black ' : '' }  `}
                    onClick={() => handleClick('tab-3')} >
                    Easy Sharing
                </button>
                <hr className="md:hidden"/>
            </div>
            {feature === 'tab-1' && 
                <div className="flex flex-col gap-5 items-center mt-10 lg:flex-row lg:px-20 lg:gap-10 " >
                    <img className="w-auto lg:w-[40vw] "
                    src={tab1icon} alt="Illustration" />
                    <div className="flex flex-col items-center gap-5 mt-7 lg:items-start  " >
                        <h1 className="text-3xl " >
                            Bookmark in one click</h1>
                        <p className="text-center text-[#5c5b5b] lg:text-left " >
                            Organize your bookmarks however you like. Our simple drag and drop feature gives you complete charge over how you manage your favourite sites </p>
                        <button className=" px-6 py-1 border text-white border-[hsl(231,69%,60%)] bg-[hsl(231,69%,60%)] hover:bg-white hover:text-[hsl(231,69%,60%)] rounded-md  " >
                            More info
                        </button>
                    </div>
                </div>
            }
            {feature === 'tab-2' && 
                <div className="flex flex-col gap-5 items-center mt-10 lg:flex-row lg:px-20 lg:gap-10 " >
                    <img className="w-auto lg:w-[40vw] "
                    src={tab2Icon} alt="Illustration" />
                    <div className="flex flex-col items-center gap-5 mt-7 lg:items-start  " >
                        <h1 className="text-3xl " >
                            Intelligent Search</h1>
                        <p className="text-center text-[#5c5b5b] lg:text-left " >
                            Organize your bookmarks however you like. Our simple drag and drop feature gives you complete charge over how you manage your favourite sites </p>
                        <button className=" px-6 py-1 border text-white border-[hsl(231,69%,60%)] bg-[hsl(231,69%,60%)] hover:bg-white hover:text-[hsl(231,69%,60%)] rounded-md  " >
                            More info
                        </button>
                    </div>
                </div>
            }
            {feature === 'tab-3' && 
                <div className="flex flex-col gap-5 items-center mt-10 lg:flex-row lg:px-20 lg:gap-10 " >
                    <img className="w-auto lg:w-[40vw] "
                    src={tab3Icon} alt="Illustration" />
                    <div className="flex flex-col items-center gap-5 mt-7 lg:items-start  " >
                        <h1 className="text-3xl " >
                            Share your bookmarks</h1>
                        <p className="text-center text-[#5c5b5b] lg:text-left " >
                            Organize your bookmarks however you like. Our simple drag and drop feature gives you complete charge over how you manage your favourite sites </p>
                        <button className=" px-6 py-1 border text-white border-[hsl(231,69%,60%)] bg-[hsl(231,69%,60%)] hover:bg-white hover:text-[hsl(231,69%,60%)] rounded-md  " >
                            More info
                        </button>
                    </div>
                </div>
            }
        </main>
    )
}