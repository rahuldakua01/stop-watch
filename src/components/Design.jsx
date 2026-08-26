import React, { useState,useRef, useEffect, useEffectEvent } from 'react'

const Design = () => {


    const [isRunning, setIsRunning] = useState(false)
    const [elapsedTime, setElapsedTime] = useState(0)
    const intervalIdRef = useRef(null)
    const startTimeRef = useRef(0)

    useEffect(() => {
        if(isRunning){
            intervalIdRef.current = setInterval(()=>{
                setElapsedTime(Date.now()-startTimeRef.current)
            },10)
        }

        return()=>{
            clearInterval(intervalIdRef.current)
        }

    }, [isRunning])
    


    const start = ()=>{
        setIsRunning(true)
        startTimeRef.current = Date.now() - elapsedTime;


    }

    const stop = ()=>{
        setIsRunning(false)
    }

    const reset = ()=>{
        setElapsedTime(0)
        setIsRunning(false)
    }

    const formatTime = ()=>{

        let hours = Math.floor(elapsedTime / (1000 * 60 * 60))
        let min = Math.floor(elapsedTime / (1000 * 60) % 60)
        let sec = Math.floor(elapsedTime / (1000 % 60))
        let milisec = Math.floor(elapsedTime % 1000 / 10)

        hours = String(hours).padStart(2, "0");
        min = String(min).padStart(2, "0");
        sec = String(sec).padStart(2, "0");
        milisec = String(milisec).padStart(2, "0");


        return `${min}:${sec}:${milisec}`
    }


  return (
    <div className='flex items-center flex-col justify-center text-white bg-black h-screen w-screen'>
        <div className='h-100 p-10 rounded-4xl border-none bg-transparent shadow-[0_0_30px_rgba(52,211,153,0.6)]'>
            <h1 className='text-9xl font-bold'>{formatTime()}</h1>
            
            <div className='flex gap-5 items-center justify-center mt-30'>
                <button onClick={()=>{
                    start()
                }} className='px-5 py-2 font-semibold active:scale-95 cursor-pointer active:bg-green-600 bg-green-500  text-2xl rounded-xl'>Start</button>
                <button onClick={()=>{
                    stop()
                }} className='px-5 py-2 font-semibold active:scale-95 cursor-pointer active:bg-red-600 bg-red-500 text-2xl rounded-xl'>Stop</button>
                <button onClick={()=>{
                    reset()
                }} className='px-5 py-2 font-semibold active:scale-95 cursor-pointer active:bg-gray-300 bg-white text-black text-2xl rounded-xl'>Reset</button>
            </div>
        </div>
        
        
    </div>
  )
}

export default Design