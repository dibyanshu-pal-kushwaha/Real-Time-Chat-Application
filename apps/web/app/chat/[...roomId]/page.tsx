"use client"
import TextInput from "@repo/ui/text-input";

export  default function ChatPage(){
    return (
        <div style={{
            height: "100vh",
            width: "100vw",
            background :"black",
            display :"flex",
            justifyContent:"space-between",
            flexDirection:"column"
        }}>
            <div>
                Chat room
            </div>
            <div >
                <TextInput placeholder ="Message..." value="" onChange={()=>{}} size ="small"/>
            </div>
        </div> 
    )
}