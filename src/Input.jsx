import { useField } from 'formik';
import React from 'react';
import FormikHOC from './FormikHOC';

function Input({ id, autocomplete, type,  name, placeholder}) {
    const field= useField(name);

    const[data, meta]= field;

    const{value, onBlur, onChange}=data;
    const{touched, error}= meta;
    return (
        <>
            <div className='relative mb-2'>
                <input onBlur={onBlur} value={value} onChange={onChange} name={name} id={id} autoComplete={autocomplete} type={type} required
                    className='px-2 py-2 w-80 text-xl rounded-md border border-gray-600 ' placeholder={placeholder} />
            </div>


            {touched && error && (<div className='text-red-700 font-semibold' >{error}</div>)}


</>) 
}
export const FormikInput = FormikHOC(Input);
export default Input;
