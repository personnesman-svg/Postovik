import UserLabel from "./UserLabel";
import Modal from "./Open_post/Modal"
import { useState } from "react";
const PostCard = ({post})=>{
  const [vis,SetVis] = useState(false)
  
  function SwithVis(){
    SetVis(prev=>!prev)
  }

    return(
            <article className='post-card'>
              <h3>{post.title}</h3>
              <a onClick={SwithVis}>Read more</a>
              <Modal open={vis}>
                <p>{post.content}</p>
                <button onClick={SwithVis}>Close</button>
              </Modal>
              <UserLabel post={post}></UserLabel>
            </article>
    );
}


export default PostCard;