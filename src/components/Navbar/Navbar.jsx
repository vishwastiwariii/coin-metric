import React from 'react'
import logo from '../../assets/logo.png'
import { useContext } from 'react'
import { CoinContext } from '../../context/coinContext'
import { Link } from 'react-router-dom'

function Navbar() {

  const {setCurrency , currency} = useContext(CoinContext)

  return <>
  <div className='font-(family-name:Outfit, sans-serif)
 p-10 pl-20 pr-20 flex justify-between border-b-2'>
    <div>
      <Link to={'/'}> 
       <img src={logo} />
      </Link>
    </div>
  <div className='mt-2 flex justify-between gap-10'>
    <Link to={'/'}>
      <h3 className='hidden md:block'>Home</h3>
    </Link>
    <h3 className='hidden md:block'>Features</h3>
    <h3 className='hidden md:block'>Pricing</h3>
    <h3 className='hidden md:block'>Blog</h3>
  </div>
    <div className='flex justify-between gap-5'>
        <select className='outline-2 rounded-md' onClick={(e)=>{
          const value = e.target.value;
          if(value === "USD"){
            setCurrency({
              name:'usd',
              symbol:'$'
            })
          } else if (value === "INR"){
            setCurrency({
              name:"inr",
              symbol:"Rs."
            }) }
        }}>

            <option value="USD">USD</option>

            <option value="INR">INR</option>

        </select>
        <button className='text-s rounded-4xl text-black bg-gray-50 pl-4 pr-4 pt-1 pb-1'>
            Sign Up
        </button>
  </div>
  </div>
  </>
}


export default Navbar