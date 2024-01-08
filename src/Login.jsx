import axios from 'axios';
import { withFormik } from 'formik';
import React from 'react';
import { Navigate } from 'react-router-dom';
import * as Yup from 'yup';
import Input from './Input';
import withUser from './withUser';


function callLoginApi(values, bag) {
    axios.post("https://myeasykart.codeyogi.io/login",{email:values.email, 
    password:values.password
})
.then ((response) =>{
   const {user, token}=response.data;
   localStorage.setItem("token", token)
   bag.props.setUser(user);
})
.catch(() =>{
    console.log('invalid crendentials')
});
}

const schema = Yup.object().shape({
    email: Yup.string().email().required(),
    password: Yup.string().min(6).required(),
});

const initialValues={
    email: "",
    password:"",
};

export function Login({handleSubmit, values, errors, touched, handleChange, handleBlur, user,}) {  
    if(user){
        return <Navigate to ='/'/>;
    }
    return (



        <div className="mt-4 px-4 pt-1 pb-4 max-w-6xl mx-auto  bg-white  md:px-24 md:py-20 sm:px-9 sm:py-12 sm:my-15 rounded-xl shadow shadow-black">
            <div
                className="g-6 flex h-full flex-wrap items-center justify-center lg:justify-between">
                {/* <!-- Left column container with background--> */}
                <div className="mb-12 md:mb-0 md:w-8/12 lg:w-6/12">
                    <img
                        src="lock.svg"
                        className="w-full"
                        alt="Phone image" />
                </div>

                <div className="md:w-68 lg:ml-6 lg:w-42 ">
                    
                    <form onSubmit={handleSubmit}>
                        <h1 className="text-4xl font-bold float-center pb-8 pl-16">Login</h1>
                        <Input values={values.email} error={errors.email} touched=
                        {touched.email} onChange={handleChange} onBlur={handleBlur}     name="email" type="email" id='email' required placeholder='Email Address'  autocomplete="email"  />
                        
                        <Input values={values.password} error={errors.password} touched=
                        {touched.password} onChange={handleChange} onBlur={handleBlur} name="password" type="password" id='password' required placeholder='password'  autocomplete="current-password"  />


                        <div className='mb-6 flex items-center'>
                            <input type="checkbox" className='h-4 w-4 relative float-left cursor-pointer hover:shadow-4xl ' />
                            <label className="font-semibold incline-block pl-2 hover:cursor-pointer text-primary "> Remember me </label>

                            <a href='#!' className='text-blue-500 hover:text-blue-700 pl-14 text-primary hover:underline'>Forget Password?</a>

                        </div>


                        <div>
                            <button type='submit' className='incline block w-80 rounded bg-blue-600  p-4 text-white font-semibold  hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed' >Login </button>
                        </div>
                        <div className="py-4 text-center">
                            No account?<a href='#!' className='text-blue-600 hover:text-blue-700 hover:underline'>Create one</a>
                        </div>


                    </form>
                      
                </div>
            </div>
        </div>
    )

}

const Formiklogin= withFormik
({validationSchema: schema, initialValues:initialValues, handleSubmit: callLoginApi  })
(Login);

export default withUser(Formiklogin);
