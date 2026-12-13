import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Section1 = (props) => {
    return (
        <div className='flex justify-between  gap-5 h-[90vh]  py-10 px-20 pb-20'>

            <Leftcontent />
            <Rightcontent user={props.user} />


        </div>
    )
}

export default Section1