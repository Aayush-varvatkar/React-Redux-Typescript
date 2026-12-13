import React from 'react'
import Card from './card';

const Rightcontent = (props) => {

    return (
        <div className='h-full w-2/3 flex overflow-x-scroll gap-6 '>
            {
                props.user.map((elem) => {
                    return (
                        <Card img={elem.img} tag={elem.tag} color={elem.color} />
                    )
                })
            }
        </div>
    )
}

export default Rightcontent