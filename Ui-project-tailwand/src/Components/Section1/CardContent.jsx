import React from 'react'

const CardContent = (props) => {
    return (
        <div>
            <div className='h-full w-full top-0 left-0 absolute flex flex-col justify-between p-8'>
                <h2 className='bg-yellow-50 rounded-full w-fit px-3 py-1 flex justify-between'>
                    1
                </h2>
                <div className='text-white'>
                    <p className='font-medium mb-3.5'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque quis voluptatem eos? Lorem ipsum dolor sit amet consectetur.
                    </p>
                    <button style={{background:props.color}} className='mt-6 rounded-4xl px-4 py-1.5 font-medium'>
                        {props.tag}
                    </button>
                </div>

            </div>
        </div>
    )
}

export default CardContent