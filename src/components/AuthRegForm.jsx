import "../AuthRegForm.css"
import { useEffect, useState } from "react";
import Profile from "./Profile";
import AddPost from "../services_icons/plus.svg";
import Modal from "../components/Open_post/Modal";

const AuthRegForm = () => {
    const [userReg, setUserReg] = useState(false);
    const [username, setUsername] = useState("");
    const [vis, SetVis] = useState(false);
    const [posts, setPosts] = useState([]);
    const [editPost, setEditPost] = useState(null);

    function SwithVis() {
        SetVis(prev => !prev);
    }

    const loadPosts = async () => {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:8000/backend-postovik/profile.php?token=${encodeURIComponent(token)}`);
        const data = await res.json();
        if (Array.isArray(data)) setPosts(data);
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            fetch(`http://localhost:8000/backend-postovik/reg_auth.php?token=${encodeURIComponent(token)}`)
                .then(res => res.json())
                .then(data => {
                    if (data.User_Reg) {
                        setUserReg(true);
                        setUsername(data.username);
                    } else {
                        localStorage.removeItem('token');
                    }
                })
                .catch(() => localStorage.removeItem('token'));
        }
    }, []);

    useEffect(() => {
        if (userReg) loadPosts();
    }, [userReg]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        formData.append(e.nativeEvent.submitter.name, "1");
        const res = await fetch("http://localhost:8000/backend-postovik/reg_auth.php", {
            method: "POST",
            body: formData,
        });
        const data = await res.json();
        if (data.User_Reg) {
            localStorage.setItem('token', data.token);
            setUserReg(true);
            setUsername(data.username);
        } else {
            alert(data.error || "Ошибка");
        }
    };

    const handlePostSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        formData.append('token', localStorage.getItem('token'));
        formData.append('action', editPost ? 'update' : 'create');
        if (editPost) formData.append('post_id', editPost.id);

        const res = await fetch("http://localhost:8000/backend-postovik/profile.php", {
            method: "POST",
            body: formData,
        });
        const data = await res.json();
        if (data.success) {
            alert(data.message);
            SetVis(false);
            setEditPost(null);
            e.target.reset();
            loadPosts();
        } else {
            alert(data.error || "Ошибка");
        }
    };

    const handleDelete = async (postId) => {
        if (!confirm("Удалить пост?")) return;
        const formData = new FormData();
        formData.append('token', localStorage.getItem('token'));
        formData.append('action', 'delete');
        formData.append('post_id', postId);

        const res = await fetch("http://localhost:8000/backend-postovik/profile.php", {
            method: "POST",
            body: formData,
        });
        const data = await res.json();
        if (data.success) {
            alert(data.message);
            loadPosts();
        } else {
            alert(data.error || "Ошибка");
        }
    };

    const handleEdit = (post) => {
        setEditPost(post);
        SetVis(true);
    };

    if (userReg === false) {
        return (
            <div className="card">
                <form onSubmit={handleSubmit}>
                    <label>Name</label>
                    <input type="text" placeholder="Vanya" required maxLength="20" name="user_name" />
                    <label>Email</label>
                    <input type="email" placeholder="example@gmail.com" name="email" />
                    <label>Password</label>
                    <input type="password" placeholder="********" required name="password" />
                    <div className="row">
                        <button className="signin" type="submit" name="login">Sign In</button>
                        <a href="#">Forgot Password?</a>
                    </div>
                    <p className="signup-text">
                        Dont have an Account?
                        <button className="signup" type="submit" name="reg">Sign Up</button>
                    </p>
                </form>
            </div>
        );
    }

    return (
        <>
            <section style={{ maxWidth: "90vw" }}>
                <Profile username={username} posts={posts} onDelete={handleDelete} onEdit={handleEdit} />
                <article className='post-card' style={{ display: "inline-block", margin: "0.5vw" }} onClick={() => { setEditPost(null); SwithVis(); }}>
                    <img src={AddPost} style={{ maxWidth: "5vw", justifySelf: "center", display: "flex", cursor: "pointer" }} alt="add"></img>
                    <h2 style={{ cursor: "pointer" }}>Добавить пост</h2>
                </article>
            </section>
            <Modal open={vis}>
                <form onSubmit={handlePostSubmit}>
                    <label>Title:</label>
                    <input style={{ padding: "0.5vw", marginLeft: "1vw", marginTop: "1vw" }} type="text" name="title" required defaultValue={editPost?.title || ''}></input><br></br><br></br>
                    <label>Content:</label><br></br>
                    <textarea style={{ width: "50vw", height: "30vh", marginLeft: "1vw" }} name="content" required defaultValue={editPost?.content || ''}></textarea><br></br>
                    <button type="submit" style={{ backgroundColor: "green", marginTop: "1vw" }}>{editPost ? 'Обновить' : 'Create'}</button>
                </form>
                <button style={{ marginTop: "1.5vw" }} onClick={() => { SetVis(false); setEditPost(null); }}>Cancel</button>
            </Modal>
        </>
    );
}

export default AuthRegForm;