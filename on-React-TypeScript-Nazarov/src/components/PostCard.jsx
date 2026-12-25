const PostCard = (props) => {
    const {title, body} = props
  return (
    <article className="post-card">
      <h3>{title}</h3>
      <p>{body}</p>
      <a href="#">Read more</a>
    </article>
  );
};

export default PostCard;
