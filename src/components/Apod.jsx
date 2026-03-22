import React from 'react'
import { useState,useEffect } from 'react'

export const APOD = () => {

  const [pic , setPic] = useState([])
useEffect(()=>{
  async function getData (){
  try{
  const res  = await fetch('https://api.nasa.gov/planetary/apod?api_key=REF78kOWNTJH33totSLWeDMtYU5tiEe6sxOEXM6Y&count=10')
  const data  = await res.json()
  setPic(data || [])
  }catch(err){
    console.log('Error:' , err)
  }
  }
  getData()
},[])


  return (
    <div className='grid'>
      {pic.map((o, index)=>(
        <div className='card' key={index}>
          <img src={o.url} alt='apod'></img>
          <p>{o.date}</p>
        </div>
      ))}
    </div>
  )
}
