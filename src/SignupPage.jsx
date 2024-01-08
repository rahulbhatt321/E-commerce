import React from "react";

function SignupPage() {
    return (
        <>

            <div className="mt-4 px-4 pt-1 pb-4 max-w-6xl mx-auto  bg-white  md:px-24 md:py-20 sm:px-9 sm:py-12 sm:my-15 rounded-xl shadow shadow-black">

                <div
                    className="g-6 flex h-full flex-wrap items-center justify-center lg:justify-between">
                    {/* <!-- Left column container with background--> */}
                    <div className="mb-12 md:mb-0 md:w-8/12 lg:w-6/12">
                        <img
                            src="penning.webp"
                            className="w-full"
                            alt="Phone image" />
                    </div>

                    <div className="md:w-8/12 lg:ml-6 lg:w-5/12">
                        <h1 className="text-4xl font-bold float-center pb-6">Create An Account</h1>
                        <form>
                            <div className='relative mb-6'>

                                <input type="text" className='px-2 py-2 w-80 text-xl rounded-md border border-gray-600' placeholder='Username' />
                            </div>
                            <div className='relative mb-6'>

                                <input type="text" className='px-2 py-2 w-80 text-xl rounded-md border border-gray-600' placeholder='Email Address' />
                            </div>

                            <div className='relative mb-6'>
                                <input type="text" className='px-2 py-2 w-80 text-xl rounded-md border border-gray-600' placeholder='Password' />
                            </div>

                            <div className='mb-6 flex items-center'>
                                <input type="checkbox" className='h-4 w-4 relative float-left cursor-pointer hover:shadow-4xl ' />
                                <label className="font-semibold incline-block pl-2 hover:cursor-pointer text-primary "> Remember me </label>

                                <a href='#!' className='text-blue-500 hover:text-blue-700 pl-14 text-primary hover:underline'>Forget Password?</a>

                            </div>

                            <div className=''>
                                <button className='incline block w-80 rounded bg-blue-600  p-4 text-white font-semibold text-xl hover:bg-blue-700'>Signup </button>
                            </div>
                            <div className="py-4 px-10">
                                Already have an account?<a href='#!' className='hover:text-blue-700 hover:underline text-blue-600'>Sign in</a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>


        </>
    )
}

export default SignupPage;

