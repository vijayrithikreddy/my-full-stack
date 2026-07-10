import React, { useEffect, useState } from 'react'

function Timer() {
    const [time , setTime] = useState(60);
    useEffect(() => {
        const interval = setInterval(() => {
    console.log("Hello");
  }, 1000);

  return () => clearInterval(interval);
    },[]);
  return (
    <>
    <h4>{time}</h4>
    
       
      
    </>
  )
}

export default Timer
