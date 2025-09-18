import googleIcon from '../assets/images/logo-chrome.svg'
import firefoxIcon from '../assets/images/logo-firefox.svg'
import operaIcon from '../assets/images/logo-opera.svg'
import dots from '../assets/images/bg-dots.svg'

export default function Download(){
    return(
        <main id='Download' className='flex flex-col items-center gap-5 p-10 mt-10 ' >
            <h2 className="text-3xl" >Download the Extension</h2>
            <p className='text-center text-[#5c5b5b] mb-5 md:w-[60%] m-auto '>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus neque vitae voluptates iusto sunt libero possimus laborum voluptatem, </p>
            <div className="flex flex-col gap-7 md:flex-row lg:gap-10 " >
                <div className='flex flex-col gap-2 items-center py-7  bg-[#f9f9f9] rounded-lg shadow-xl ' >
                    <img src={googleIcon} alt="Google logo" />
                    <h3>Add to Chrome</h3>
                    <p className='text-[#8e8e8e] mb-7' >
                        Mininum Version 62</p>
                    <img src={dots} alt="Dots" />
                    <button className=" px-6 py-1 border text-white border-[hsl(231,69%,60%)] bg-[hsl(231,69%,60%)] hover:bg-white hover:text-[hsl(231,69%,60%)] rounded-md mt-6  " >
                            Add & Install Extension
                        </button>
                </div>
                <div className='flex flex-col gap-2 items-center py-7  bg-[#f9f9f9] rounded-lg shadow-xl lg:mt-10 ' >
                    <img src={firefoxIcon} alt="Google logo" />
                    <h3>Add to Firefox</h3>
                    <p className='text-[#8e8e8e] mb-7' >
                        Mininum Version 55</p>
                    <img src={dots} alt="Dots" />
                    <button className=" px-6 py-1 border text-white border-[hsl(231,69%,60%)] bg-[hsl(231,69%,60%)] hover:bg-white hover:text-[hsl(231,69%,60%)] rounded-md mt-6  " >
                            Add & Install Extension
                        </button>
                </div>
                <div className='flex flex-col gap-2 items-center py-7  bg-[#f9f9f9] rounded-lg shadow-xl lg:mt-20 ' >
                    <img src={operaIcon} alt="Google logo" />
                    <h3>Add to Opera</h3>
                    <p className='text-[#8e8e8e] mb-7' >
                        Mininum Version 46</p>
                    <img src={dots} alt="Dots" />
                    <button className=" px-6 py-1 border text-white border-[hsl(231,69%,60%)] bg-[hsl(231,69%,60%)] hover:bg-white hover:text-[hsl(231,69%,60%)] rounded-md mt-6  " >
                            Add & Install Extension
                        </button>
                </div>
            </div>
        </main>
    )
}