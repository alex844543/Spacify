import React from 'react'
import { Cards } from './Cards';
import './App.css'

const data = [
  {
    id: 1,
    title: "Artemis II Mission Progress",
    description: "Preparations continue for sending astronauts around the Moon.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
    date: "2026",
  },
  {
    id: 2,
    title: "Mars Rover Discoveries",
    description: "Rovers continue capturing stunning images and data from Mars.",
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=500&h=300&fit=crop",
    date: "2026",
  },
  {
    id: 3,
    title: "James Webb Telescope Discoveries",
    description: "New deep space images reveal galaxies billions of light years away.",
    image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031",
    date: "2026",
  },
  {
    id: 4,
    title: "Private Space Industry Growth",
    description: "More companies are launching rockets and reducing costs.",
    image: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2",
    date: "2026",
  },
  {
    id: 5,
    title: "Lunar Base Research",
    description: "Scientists are working on sustainable Moon base concepts.",
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=500&h=300&fit=crop",
    date: "2026",
  },
  {
    id: 6,
    title: "Satellite Technology Expansion",
    description: "New satellites are improving communication and global coverage.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    date: "2026",
  },
  {
    id: 7,
    title: "Deep Space Exploration Missions",
    description: "New missions are being planned to explore outer planets.",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564",
    date: "2026",
  }
];


export const Home = () => {
  return (
    <>
    <h1>Space Exploration News</h1>
    <div className='cards-container'>
        {data.map((item)=>(
            <Cards key={item.id} {...item}/>
        ))}
    </div>
    </>
  )
}
