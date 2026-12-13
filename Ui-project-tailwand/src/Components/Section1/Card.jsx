import React from 'react'
import CardContent from './CardContent'



const card = (props) => {
    return (

        <div className='h-full w-1/3 rounded-4xl overflow-hidden relative shrink-0'>


            <img className='h-full w-full object-cover  ' src={props.img} alt="" />


            <CardContent tag={props.tag} color={props.color}/>



        </div>
    )
}

export default card