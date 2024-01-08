import React from 'react'

export const Button = (props) => {
    return (
        <div>
            <div>
                <button {...props} className={'bg-orange-600 text-white rounded-md  py-4 w-56 text-xl font-semibold hover:bg-orange-700 '}></button>
            </div>
        </div>
    )
}
