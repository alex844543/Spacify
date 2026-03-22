import React from 'react'
import { useEffect,useState } from 'react'
import '../App.css'

export const Mars = () => {

  const [data , setData] = useState([])
useEffect(()=>{
  async function getData() {
    try{
      const res = await fetch('https://rovers.nebulum.one/api/v1/rovers/curiosity/photos?earth_date=2015-06-03')
      const dataa = await res.json()
      setData(dataa.photos || [])
    }
    catch(err){
      console.error('Error fetching data:', err)
    }
  }
  getData()
},[])
  
  return (
    <div className='grid'>
      {data.map((photo) => (
        <div className='card' key={photo.id}>
         <img src={photo.img_src} alt='mars'/>
         <p>{photo.earth_date}</p>
         <p></p>
        </div>
      ))}
    </div>
  )
}
