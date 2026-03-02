import React, { useEffect, useState } from 'react'
import Chart from 'react-google-charts'

const LineChart = ({historicalData}) => {

    const [data,setData] = useState([["Date" , "Prices"]]); 

    useEffect(()=>{
        let dataCopy = [["Date" , "Prices"]]; 
        if(historicalData.prices){
            historicalData.prices.map((item)=>{
            dataCopy.push([new Date(item[0]), Number(item[1])]);
        })
            setData(dataCopy)
        }
    },[historicalData])


  return (
    <div className='p-10'> 
        <Chart 
        className='rounded-md w-5vh h-4vh'
        chartType='LineChart'
        data={data}
        height = "100%"
        legendToggle
    />
    </div>
  )
}

export default LineChart