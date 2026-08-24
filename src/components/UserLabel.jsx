import { Fragment } from "react"
import classes from "./UserLabel.module.css"

export default function UserLabel({post}){
    return(
        <Fragment>
            <p className={classes.author}>Author: {post.author_name}</p>
        </Fragment>
    )
}