import { useEffect, useState } from "react"

const currency = ['RUB','USD','EUR']

const rates = {
    RUB:1,
    USD:0.011,
    EUR:0.01
}

export const CalculateVal = () => {

    const [value1,setValue1] = useState('')
    const [value2,setValue2] = useState('')

    const [currency1, setCurrency1] = useState('RUB')
    const [currency2, setCurrency2] = useState('USD')

    const [activeInput, setActiveInput] = useState<'left' | 'right'>('left')
  
    const handleLeftChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setActiveInput('left')
        setValue1(e.target.value)
    }

    const handleRightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setActiveInput('right')
        setValue2(e.target.value)
    }

    useEffect(()=>{
        if(activeInput === 'left' && value1){
            const numValue = parseFloat(value1)
            if(!isNaN(numValue)){
                const result = (numValue / rates[currency1 as keyof typeof rates] * rates[currency2 as keyof typeof rates])
                setValue2(result.toFixed(2))
            } else {
                setValue2('')
            }
        }
    },[value1, currency1, currency2, activeInput])
    
    useEffect(() => {
        if (activeInput === 'right' && value2) {
          const numValue = parseFloat(value2)
          if (!isNaN(numValue)) {
            const result = (numValue / rates[currency2 as keyof typeof rates]) * rates[currency1 as keyof typeof rates]
            setValue1(result.toFixed(2))
          } else {
            setValue1('')
          }
        }
    }, [value2, currency2, currency1, activeInput])

    return (
        <div style={{display:'flex',marginTop:60,marginBottom:60}}>
            <div>
                <div>
                    {currency.map(c=>(
                        <button key={c} onClick={()=>setCurrency2(c)}>{c}</button>
                    ))}
                </div>
                <input 
                    type="text"
                    value={value1}
                    placeholder="0"
                    onChange={handleLeftChange}
                />
            </div>
            <p>  {'   <-------------->   '}  </p>
            <div>
                <div>
                    {currency.map(c=>(
                        <button key={c} onClick={()=>setCurrency1(c)}>{c}</button>
                    ))}
                </div>
                <input 
                    type="text"
                    value={value2}
                    placeholder="0"
                    onChange={handleRightChange}
                />
            </div>
        </div>
    )
}