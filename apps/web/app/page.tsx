
"use client"
import TextInput from "@repo/ui/text-input";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home(){
  const router = useRouter();

  const [roomname,setRoomName] = useState("");  
  return (
    <div style={{
      height:"100vh",
      width:"100vw",
      background:"black",
      display:"flex",
      justifyContent:"center",
      justifyItems:"center"
    }
    }>
    <div style={{
      position: "absolute", bottom: 0,
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      justifyContent:"center",
      
    }}>
    <TextInput placeholder="Room Name" value={roomname} onChange={(e) => setRoomName(e.target.value)} size ="small" />
    <button onClick={() => {
            if (roomname.trim() !== "") {
              router.push(`/chat/${roomname}`); 
            } else {
              alert("Please enter a room name!");
            }
          }} >Join Room</button>
    </div>
    </div>
  )
}