import { useState } from "react"
import { quastions } from "../data"

export const Game = () => {

    const [step,setStep] = useState(0)
    const [winCorrect,setWinCorrect] = useState(0)

    const clickVariant = (index:number) => {
        if(quastions[step].correct === index){
            setWinCorrect(prev => prev + 1)
        }
        setStep(step+1)
    }

    return (
        <div style={{borderBottom:'3px solid black',display:'flex',alignItems:'center',flexDirection:'column'}}>
            {step >= quastions.length ? (
                <div>
                    Результат: Вы правильно ответили на {winCorrect} из {quastions.length} вопросов!!!
                    <button onClick={()=>window.location.reload()}>Пройти еще раз</button>
                </div>
            ):(
                <div>
                    <h1>Ответь на 3 вопроса моей игры</h1>
                    <div style={{display:'flex',alignItems:'center',flexDirection:'column'}}> 
                        <h3>{quastions[step].title}</h3>
                        <p>Варианты ответа:</p>
                        <ul>
                            {quastions[step].variants.map((varik,index) => (
                                <button key={varik} onClick={()=>clickVariant(index)}>{varik}</button>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    )
}