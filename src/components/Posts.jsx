import { useEffect, useRef, useState } from "react";
import PostCard from "./PostCard";

const nopost_style = {marginTop:"1rem",color:"#888"};

const Posts = ()=>{
    const [search,setSearch] = useState("");
    const [posts,setPosts] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    const handlerInput = (e)=>{
        setSearch(e.target.value);
    };

    const inputRef = useRef();

    useEffect(()=>{
        const fetchPosts = async()=>{
            try{
                setLoading(true);
                setError("");
                const res= await fetch('http://localhost:8000/backend-postovik/get_all_posts.php');
                if (!res.ok)
                    throw new Error("Error");
                const data = await res.json();
                setPosts(data);
                inputRef.current.focus();
            }
            catch(err){
                setError(err.message || "Error");
                console.log(err);
            }
            finally{
                setLoading(false);
            }
        }
        fetchPosts();
    },[])

    if(error)
        return <p style={{color: "red"}}>{error}</p>;
        const filteredPosts = posts.filter(post =>
post.title.toLowerCase().includes(search.toLowerCase()) ||
String(post.author_name).toLowerCase().includes(search.toLowerCase())
);

    const renderPost = ()=>!loading
            ? filteredPosts.map(post=> <PostCard key={post.id} post={post}></PostCard>) 
            : <p>Loading...</p>;

    return(
        <div className='container'>
          <h2>Добро пожаловать в Postovik</h2>
          <input type="text" placeholder='Search posts or enter author name...' className='search-input'
          value={search} onChange={handlerInput} ref={inputRef}/>
          <section className='posts'>
            {filteredPosts.length === 0 && !loading &&(
                <p style={nopost_style}>No posts</p>
            )}
            {renderPost()}
          </section>
        </div>
    );
}
export default Posts;