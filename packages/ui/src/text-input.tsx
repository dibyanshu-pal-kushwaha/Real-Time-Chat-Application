interface PropType{
    placeholder:string,
    size : string,
    value: string,
    onChange :(e:React.ChangeEvent<HTMLInputElement>)=>void
}

export  default function TextInput({placeholder,size, onChange,value}:PropType){
    return (
            <input type="text" value={value}  onChange={onChange} placeholder= {placeholder} style={{
                    padding: size  === "big"? 20 :10,
                    margin :  size === "big"? 20 :10,
                    borderColor:"black",
                    borderWidth:1, 
                    borderRadius:10,
                }
            }></input>
        
    )
}