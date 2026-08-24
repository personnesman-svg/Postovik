const Profile = ({ username, posts, onDelete, onEdit }) => {
    return (
        <>
            <p style={{margin: "0", padding: "0", fontSize: "1.8rem"}}>Привет, {username}</p>
            <div style={{ padding: "1vw" }}>
                <h2>Мои посты</h2>
                {(!posts || posts.length === 0) && <p>У вас пока нет постов. Создайте первый!</p>}
                {posts && posts.map(post => (
                    <div key={post.id} className='post-card' style={{ border: "1px solid #ccc", padding: "1vw", marginBottom: "1vw", borderRadius: "8px", background: "#f9f9f9" }}>
                        <h3 style={{ margin: "0 0 0.5vw 0" }}>{post.title}</h3>
                        <p style={{ margin: "0 0 0.5vw 0", whiteSpace: "pre-wrap" }}>{post.content}</p>
                        <div style={{ marginTop: "1vw" }}>
                            <button onClick={() => onEdit(post)} style={{ backgroundColor: "blue", color: "white", padding: "0.5vw 1vw", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "0.5vw" }}>Изменить</button>
                            <button onClick={() => onDelete(post.id)} style={{ backgroundColor: "red", color: "white", padding: "0.5vw 1vw", border: "none", borderRadius: "4px", cursor: "pointer" }}>Удалить</button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};
export default Profile;