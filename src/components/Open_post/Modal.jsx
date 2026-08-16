import { useRef,useEffect } from "react"
import { createPortal } from "react-dom"
import classes from "./Modal.module.css"

export default function Modal({children,open}){
    const dialog = useRef()
    useEffect(()=>{
        if(open)
            dialog.current.showModal()
        else
            dialog.current.close()
    },[open])
    return createPortal(<dialog className={classes.window} ref={dialog}>{children}</dialog>,document.getElementById("modal"))
}