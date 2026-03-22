import React from 'react'

export const Cards = ({title , description , image , date}) => {
  return (
    <div className='card'>
        <img src ={image} alt={title}/>
        <h1>{title}</h1>
        <h3>{description}</h3>
        <h4><b>{date}</b></h4>
    </div>
  )
}
