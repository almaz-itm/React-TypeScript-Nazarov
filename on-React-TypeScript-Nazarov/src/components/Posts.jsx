import PostCard from "./PostCard";

const postData = [
  { id: 1, title: "Первый пост", body: "Это описание первого поста." },
  { id: 2, title: "Второй пост", body: "Это описание второго поста." },
  { id: 3, title: "Третий пост", body: "Это описание 3 поста." },
];

const Posts = () => {
  return (
    <div className="container">
      <h2>Добро пожаловать в MiniBlog!</h2>

      <input
        type="text"
        placeholder="Search posts..."
        className="search-input"
      />

      <section className="posts">
        {postData && postData.length > 0 ? (
            postData.map((post) => (
                <PostCard key={post.id} title={post.title} body={post.body} />
            )) 
        ) : (
            <p style={{ marginTop: '1rem', color: '#888' }}>No posts</p>
        )}
      </section>
    </div>
  );
};

export default Posts;
