import React from "react"

export default function Pad(props){
    // const [isOn, setIsOn] = React.useState(props.on)

    const className = `pad-button ${props.on? "on": "off"}`

    return(
        <button onClick={()=> props.toggle(props.id)} id={props.id} style={{backgroundColor: props.color}} className={className}></button>
    )
}