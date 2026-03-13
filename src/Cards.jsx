import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


const Cards = () => {
    const [data,setData]=useState([]);
    const navigate=useNavigate([])
    useEffect(()=>{
        async function fetchData (){
            const resonse= await fetch('https://jsonplaceholder.typicode.com/posts') 
            const data=await resonse.json()
            setData(data);
        }
        fetchData()
    },[])


  return (
   <div style={{ padding: "20px" }}>
      <h1>All Cards</h1>

      {data.map((item) => (
        <div
          key={item.id}
          onClick={() => navigate(`/profile/${item.id}`)}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
            cursor: "pointer",
            borderRadius: "10px",
            backgroundColor:"grey"
          }}
        >
          <p><b>User ID:</b> {item.userId}</p>
          <p><b>Title:</b> {item.title}</p>
          <p><b>Body:</b> {item.body}</p>
        </div>
      ))}
    </div>
  )
}

export default Cards
