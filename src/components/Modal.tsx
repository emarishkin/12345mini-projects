import {useState } from 'react'
import danger from '../assets/dangerImg.webp'

export const Modal = () => {

    const [open,setOpen] = useState(false)
 
    const handleOpenModal = () => {
        setOpen(true)
    }

    return (
        <>
            {open === false ? (
                <div style={{display:'flex',alignItems:'center',flexDirection:'column',marginBottom:60,marginTop:40}}>
                    <button onClick={handleOpenModal}>Открыть модальное окно</button>
                </div>
            ):('')}
            
            {open && (
                <div style={{borderBottom:'3px solid black',display:'flex',alignItems:'center',flexDirection:'column'}}>
                    <h2>Внимание</h2>
                    <img src={danger} alt="Картинка ракетная опасностьь" />
                    <p>Модальное окно при помощить useState через пропсы</p>
                    <button onClick={()=>setOpen(false)}>Закрыть модальное окно</button>
                </div>
            )}
        </>
    )
}