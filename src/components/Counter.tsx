import { useState } from "react"

export const Counter = () => {

    const [count,setCount] = useState(0)
    
    const handleClickPlus = () => {
        setCount(count + 1)
    }

    const handleClickMinus = () => {
        setCount(count - 1)
    }

    return (
        <div style={{borderBottom:'3px solid black',display:'flex',alignItems:'center',flexDirection:'column'}}>
            <h1>Счетчик</h1>
            <div>
                {count === 0 ? (
                    <div>
                        <button onClick={handleClickPlus}>+</button>
                    </div>
                ) : (
                    <div>
                        <button onClick={handleClickPlus}>+</button>
                        <button onClick={handleClickMinus}>-</button>
                    </div>
                )}
                
            </div>
            <p>Результат:{count}</p>
        </div>
  
    ) 
}