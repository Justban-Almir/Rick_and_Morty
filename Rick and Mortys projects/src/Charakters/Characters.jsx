import React, { useEffect, useState } from 'react'
import {getCharacters} from "./getCharacters"
import "./Characters.css"

const Characters = () => {
    const [data, setData] = useState([])

        useEffect(() => {
        const getData = async () => {
            const data = await getCharacters();
            setData(data)
        }
        getData()
    }, [])

    console.log(data);


    return (
        <div className='containerInfo'>
            {data.results?.map((characters) => (
                <div className='card' key={characters.id}>
                    <img className='imagesUser' src={characters.image} alt="" />
                    <div className='personInfo'>
                        <h3>{characters.name}</h3>
                        <p className='speciesInfo'>{characters.species}</p>
                        <p className='statusInfo' style={
                            {color: characters.status === "Alive" ? "green" : characters.status === "Dead" ? "red" : "gray"}}>{characters.status}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Characters