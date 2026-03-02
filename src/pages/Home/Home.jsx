import React, { useEffect } from 'react'
import './Home.css'
import { useContext } from 'react'
import { CoinContext } from '../../context/coinContext'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";



const Home = () => {

    const navigate = useNavigate()

    const {allCoin , currency} = useContext(CoinContext)
    const [displayCoin , setdisplayCoin] = useState([]); 
    const [input, setInput] = useState('')

    const inputHandler = (event)=>{
        setInput(event.target.value)
    }

    const submitHandler = async (event)=>{
        event.preventDefault()
        const coins = await allCoin.filter((item)=>{
           return item.name.toLowerCase().includes(input.toLowerCase())
        })
        setdisplayCoin(coins)
    }

    useEffect(()=>{
        setdisplayCoin(allCoin)
    },[allCoin])

  return (
     <div className='home'>
        <div className='m-20 max-w-600px p-2 flex flex-col items-center text-center'>
            <h1 className='m-5 font-bold text-6xl'> Largest <br />
            Crypto Marketplace </h1>
            <p className='m-5'>Welcome to the world's largest cryptocurrency marketplace. 
                <br />
                Sign up to explore more about cryptos.</p>
            <form className='m-2 rounded-md bg-white w-fit p-2'>
                <input onChange={inputHandler} value={input} className='p-2 rounded-md bg-white text-black outline-white border-black' type='text' placeholder='Search Crypto..' required></input>
                <button onClick={submitHandler} className='rounded-md pl-4 pr-4 p-2 bg-purple-600' type='submit'>Submit</button>
            </form>
        </div>
                <table className="rounded-md bg-purple-800 crypto-table w-full max-w-6xl mx-auto border-collapse text-sm md:text-base">
        <thead>
            <tr className="border-b border-white/10">
            <th className="py-4 px-6 text-left w-12">#</th>
            <th className="py-4 px-6 text-left">Coins</th>
            <th className="py-4 px-6 text-right">Price</th>
            <th className="py-4 px-6 text-right">24H Change</th>
            <th className="py-4 px-6 text-right hidden md:table-cell">Market Cap</th>
            </tr>
        </thead>

        <tbody>
            {displayCoin.slice(0, 10).map((item, index) => (
            <tr
                key={item.id}
                onClick={() => navigate(`/coin/${item.id}`)}
                className="border-b border-white/5 hover:bg-white/5 transition cursor-pointer"
            >
                
                {/* Rank */}
                <td className="py-4 px-6 text-left">{index + 1}</td>

                {/* Coin name + icon */}
                <td className="py-4 px-6 text-left flex items-center gap-3">
                <img className="w-6 h-6" src={item.image} alt={item.name} />
                <span className="font-medium">{item.name}</span>
                </td>

                {/* Price */}
                <td className="py-4 px-6 text-right tabular-nums">
                {currency.symbol}{item.current_price?.toLocaleString()}
                </td>

                {/* 24H Change */}
                <td
                className={`py-4 px-6 text-right tabular-nums font-medium ${
                    (item.price_change_percentage_24h ?? 0) < 0
                    ? "text-red-400"
                    : "text-green-400"
                }`}
                >
                {item.price_change_percentage_24h?.toFixed(2) ?? 'N/A'}%
                </td>

                {/* Market Cap */}
                <td className="hidden md:table-cell py-4 px-6 text-right tabular-nums">
                ${item.market_cap?.toLocaleString()}
                </td>
            </tr>
            ))}
        </tbody>
        </table>
     </div>
  )
}

export default Home