import { users } from "../data"
import userLogo from '../assets/userLogo.webp'
import { useState } from "react"

export const UserList = () => {
    
    const [invatesUsers,setInvatesUsers] = useState<number[]>([])
    const [search,setSearch] = useState('')

    const handleInvait = (userId:number) => {
         if(invatesUsers.includes(userId)){
            setInvatesUsers(invatesUsers.filter(id => id !== userId))
         } else {
            setInvatesUsers([...invatesUsers,userId])
         }
    }

    const filteredUsers = users.filter(user => 
        user.firstname.toLowerCase().includes(search.toLowerCase()) ||
        user.lastname.toLowerCase().includes(search.toLowerCase())     
    )

    return (
        <div style={{borderBottom:'3px solid black',display:'flex',alignItems:'center',flexDirection:'column'}}>
            <h1>Лист пользователей</h1>
            <p>При нажатии на + тожно добавить пользователя в списорк гостей</p>
            <input 
                type="text"
                placeholder="Поиск..." 
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
            />
            <div>
                {filteredUsers.map((user)=>(
                    <div style={{display:"flex",gap:10}} key={user.id}>
                        <img style={{width:40,height:40}} src={userLogo} alt="логотип юзера" />
                        <h4>{user.firstname}</h4>
                        <p>{user.lastname}</p>
                        <button onClick={()=>handleInvait(user.id)}>{invatesUsers.includes(user.id)? '-' : '+'}</button>
                    </div>
                ))}
            </div>
            <button style={{marginBottom:60}} onClick={()=>{alert(`Вы отправили приглашение ${invatesUsers.length} людям`)}}>Отправить приглашение</button>
        </div>
    )
}