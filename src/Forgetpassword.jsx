import React from "react";

function Forgetpassword() {
    return (
        <>

            <div className="mt-4 px-4 pt-1 pb-4 max-w-6xl mx-auto  bg-white  md:px-24 md:py-20 sm:px-9 sm:py-12 sm:my-15 rounded-xl shadow shadow-black">

                <div
                    className="g-6 flex h-full flex-wrap items-center justify-center lg:justify-between">
                    {/* <!-- Left column container with background--> */}
                    <div className="mb-12 md:mb-0 md:w-8/12 lg:w-6/12">
                        <img
                            src="foget.webp"
                            className="w-full"
                            alt="Phone image" />
                    </div>

                    <div className="md:w-8/12 lg:ml-6 lg:w-5/12">
                        <h1 className="text-4xl font-bold float-center pb-2">Forget your password</h1>
                        <div className="mb-6">Enter your username below to recieve password reset instructions</div>
                        <form>
                            <div className='relative mb-8'>

                                <input type="text" className='px-2 py-2 w-80 text-xl rounded-md border border-gray-600 ' placeholder='Registered Email ID' />
                            </div>

                            <div className='ml-8'>
                                <button className='incline block w-60 rounded bg-blue-600  px-4 py-2 text-white font-semibold text-xl hover:bg-blue-700'>Back to login page </button>
                            </div>
                            
                        </form>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Forgetpassword;

