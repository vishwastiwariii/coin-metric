import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom' //helps in accessing routes parameters
import { CoinContext } from '../../context/coinContext'
import  LineChart  from '../../components/Navbar/LineChart/LineChart.jsx'

const Coin = () => {

  const {coinId} = useParams()
  const {currency} = useContext(CoinContext)
  const [historicalData, setHistoricalData] = useState()
  const [coinData,setCoinData] = useState();

      const fetchCoinData = async ()=>{
          const url = `https://api.coingecko.com/api/v3/coins/${coinId}`
        const options = {
          method: 'GET',
          headers: {'x-cg-demo-api-key': 'CG-Nr45JFFLrZB8Vca6piaK1Sdi'},
          body: undefined
        };

        try {
          const response = await fetch(url, options);
          const data = await response.json();
          setCoinData(data);
        } catch (error) {
          console.error(error);
        }
      }
      
      const fetchhistoricalData = async ()=>{
        const url = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`;
        const options = {
          method: 'GET',
          headers: {'x-cg-demo-api-key': 'CG-Nr45JFFLrZB8Vca6piaK1Sdi'},
          body: undefined
        };

        try {
          const response = await fetch(url, options);
          const data = await response.json();
          setHistoricalData(data)
          console.log(data);
        } catch (error) {
          console.error(error);
        }
      }

      useEffect(()=>{
        fetchCoinData()
        fetchhistoricalData()
      },[currency])

    if(coinData && historicalData){
      return <>
        <div>
          <div className='p-5 mt-2 '>
            <img src={coinData.image.large}></img>
            <p> <b>{coinData.name} ({coinData.symbol.toUpperCase()})</b> </p>
          </div>
          <LineChart historicalData={historicalData}/>
        </div>
      </>
    } else {
      return <>
        <div className='flex h-screen items-center justify-center'>
          <button type="button" class="rounded-md p-1 bg-indigo-500 ..." disabled>
            <svg class="mr-3 size-5 animate-spin ..." viewBox="0 0 24 24">
            </svg>
            Processing…
          </button>
        </div>
      </>
    }



}

export default Coin