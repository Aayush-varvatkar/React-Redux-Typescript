import React from 'react'

const Card = (props) => {
    return (
        <div>
            <img src={props.elem.download_url} alt=""
                className='h-50 w-60 object-cover rounded-2xl'
            />
            <div>
                <h3>{props.elem.author}</h3>
            </div>
        </div>
    )
}

export default Card