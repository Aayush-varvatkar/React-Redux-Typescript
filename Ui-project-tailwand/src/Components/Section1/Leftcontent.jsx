import React from 'react'
import { ArrowUpRight } from "lucide-react";

const Leftcontent = () => {
    return (
        <div className='h-full w-1/3 flex flex-col justify-between'>
            <div>
            <h1 className='text-6xl font-bold leading-16 mb-10'>Prospective <br /> Customer <br /> Segmentation </h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis fugiat quasi molestiae ea recusandae. Nam iusto commodi aspernatur labore! Quibusdam! commodi aspernatur labore! Quibusdam!commodi aspernatur labore! Quibusdam!\
            </p>
            </div>

            <ArrowUpRight size={100} strokeWidth={2.5} />
        </div>
    )
}

export default Leftcontent