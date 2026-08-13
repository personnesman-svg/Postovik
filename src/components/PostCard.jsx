import UserLabel from "./UserLabel";

const PostCard = ({post})=>{
    return(
            <article className='post-card'>
              <h3>{post.title}</h3>
              <p>{post.desc}</p>
              <a href='#'>Read more</a>
              <UserLabel post={post}></UserLabel>
            </article>
    );
}


export default PostCard;