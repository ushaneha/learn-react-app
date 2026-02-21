import React from "react"
import pads from "./pads"
import Pad from "./Pad"

export default function SoundPads(props){

    const [soundPads, setSoundPads] = React.useState([...pads])

    function clicked(id){
        setSoundPads(prev => (prev.map(item => {
            return item.id === id ? {...item, on: !item.on} : item
        }
        )))
    }

    return (
        <div className="pad-body" style={{backgroundColor: props.darkMode? "#222222":"#cccccc"}}>
            <div className="pad-container">
                {soundPads.map(p => (<Pad id={p.id} color={p.color} on={p.on} toggle={clicked}/>)
                )}
            </div>
        </div>
    )
}