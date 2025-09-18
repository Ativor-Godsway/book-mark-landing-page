import { useState } from "react"
import arrow from '../assets/images/icon-arrow.svg'

export default function Faqs(){
    const [showQues1 ,setShowQues1] = useState(false) 
    const [showQues2 ,setShowQues2] = useState(false) 
    const [showQues3 ,setShowQues3] = useState(false) 
    const [showQues4 ,setShowQues4] = useState(false) 

    return(
        <main id="faqs" className="flex flex-col items-center gap-3 my-10 mb-20 px-8 max-w-[700px] m-auto lg:mt-[150px]  " >
            <h2 className="text-3xl text-center " >Frequently Asked Questions</h2>
            <p className='text-center text-[#5c5b5b] mb-5 md:w-[60%] m-auto '>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus neque vitae voluptates iusto sunt libero possimus laborum voluptatem, </p>
            <div className="w-[100%] " >
                <div className="flex justify-between mb-5 w-[100%] " >
                    <h3>What is a bookmark?</h3>
                    <img className={` transition-all duration-1500 ${showQues1? 'transform scale-y-[-1] ' : '' } `}
                     src={arrow} alt="arrow" 
                     onClick={() => setShowQues1(!showQues1) }/>
                </div>
                {showQues1 &&
                    <p className="mb-5 text-[#8b8b8b] " >
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim cumque eius mollitia voluptates obcaecati sapiente deleniti soluta maxime ab cupiditate quos, facilis ipsam, a itaque reiciendis exercitationem totam, sint eum?
                    </p>
                    
                }
                <hr className="mb-5" />
                <div className="flex justify-between mb-5 w-[100%] " >
                    <h3>How can I request a new browser?</h3>
                    <img className={` transition-all duration-1500 ${showQues2? 'transform scale-y-[-1] ' : '' } `}
                     src={arrow} alt="arrow" 
                     onClick={() => setShowQues2(!showQues2) }/>
                </div>
                {showQues2 &&
                    <p className="mb-5 text-[#8b8b8b] " >
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim cumque eius mollitia voluptates obcaecati sapiente deleniti soluta maxime ab cupiditate quos, facilis ipsam, a itaque reiciendis exercitationem totam, sint eum?
                    </p>
                    
                }
                <hr className="mb-5" />
                <div className="flex justify-between mb-5 w-[100%] " >
                    <h3>Is there a mobile app?</h3>
                    <img className={` transition-all duration-1500 ${showQues3? 'transform scale-y-[-1] ' : '' } `}
                     src={arrow} alt="arrow" 
                     onClick={() => setShowQues3(!showQues3) }/>
                </div>
                {showQues3 &&
                    <p className="mb-5 text-[#8b8b8b] " >
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim cumque eius mollitia voluptates obcaecati sapiente deleniti soluta maxime ab cupiditate quos, facilis ipsam, a itaque reiciendis exercitationem totam, sint eum?
                    </p>
                    
                }
                <hr className="mb-5" />
                <div className="flex justify-between mb-5 w-[100%] " >
                    <h3>What about other Chromium browsers?</h3>
                    <img className={` transition-all duration-1500 ${showQues4? 'transform scale-y-[-1] ' : '' } `}
                     src={arrow} alt="arrow" 
                     onClick={() => setShowQues4(!showQues4) }/>
                </div>
                {showQues4 &&
                    <p className="mb-5 text-[#8b8b8b] " >
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim cumque eius mollitia voluptates obcaecati sapiente deleniti soluta maxime ab cupiditate quos, facilis ipsam, a itaque reiciendis exercitationem totam, sint eum?
                    </p>
                    
                }
                <hr />
            </div>
            <button className=" px-6 py-1 border text-white border-[hsl(231,69%,60%)] bg-[hsl(231,69%,60%)] hover:bg-white hover:text-[hsl(231,69%,60%)] rounded-md  " >
                More info
            </button>
        </main>
    )
}