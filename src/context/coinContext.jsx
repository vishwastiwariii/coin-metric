import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext(); 

const CoinContextProvider = (props) => {

    const [allCoin , setAllCoin] = useState([]);
    const [currency , setCurrency] = useState({
        name: "usd",
        symbol: "$"
    })



    const fetchAllCoins = async ()=>{
        const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`;
const options = {
  method: 'GET',
  headers: {'x-cg-demo-api-key': 'CG-Nr45JFFLrZB8Vca6piaK1Sdi'},
  body: undefined
};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  setAllCoin(data)
} catch (error) {
  console.error(error);
}
    }

    useEffect(()=>{
        fetchAllCoins()
    },[currency])

    //helps us in accessing setter functions and state value in other components. 
    const contextValue = {
        allCoin , currency , setCurrency   
    }

    return (
        <CoinContext.Provider value={contextValue}>
            {props.children}
        </CoinContext.Provider>
    )
}

export default CoinContextProvider