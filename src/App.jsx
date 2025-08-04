import React, { useState } from 'react'

function App() {
  const [a, setA] = useState([
    {name:"Motorola G85 5G", price: "From 10999", ID : "id1", img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/r/l/c/-original-imah3xk892aj9gck.jpeg?q=80" },
     {name:"Poco F7 5G", price: "From 29999", ID : "id2", img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=80" },
      {name:"Oppo A53", price: "From 16499", ID : "id3", img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/f/k/e/-original-imahbfd4zqn9zazz.jpeg?q=80" },
       {name:"Motorola G85", price: "From 14999", ID : "id4", img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/n/l/u/-original-imah2fjd7wfd9ksh.jpeg?q=80" },
        {name:"Realme P3 5G", price: "From 14999", ID : "id5", img : "https://rukminim2.flixcart.com/image/120/120/xif0q/mobile/t/c/y/-original-imahaff2rbuykhcw.jpeg?q=80"}
  ])
  
  return (
  <div className= {`flex justify-center items-center w-full h-screen gap-8`}> 
               <h1 className={`font-bold mb-4 absolute top-36 left-64 text-2xl`}>Best Deals on Smartphones</h1>
       {a.map((val, index)=>{
        return <div key = {val.ID} className={`p-6 bg-white shadow-lg`} >
                   <img  className= {`w-34 h-34 rounded-lg gap-4 mb-4`}src={`${val.img}`} alt={`${val.img}`} />
                   <div className={``}>
                    <h1 className={` text-black text-sm gap-8`}>{val.name}</h1>
                    <h1 className={`font-bold text-black text-sm gap-8`}>{val.price}</h1>
                   </div>
        </div>
       })}

    </div>
  )
}

export default App