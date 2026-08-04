
const PostCard = ({post})=>{
    return(
            <article className='post-card'>
              <h3>{post.title}</h3>
              <p>{post.desc}</p>
              <a href='#'>Read more</a>
            </article>
    );
}


export default PostCard;