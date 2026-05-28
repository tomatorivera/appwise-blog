import Post from './Post'

const PostList = ({ posts, header, className }) => {
  return (
    <section>
      {header && (
        <h2 className="text-2xl font-thin text-slate-600 mb-6">{header}</h2>
      )}

      <div className={className}>
        {posts.length === 0 && (
          <p className="text-gray-600 text-xl">
            No hay posteos relacionados para mostrar
          </p>
        )}

        {posts.map((post, index) => {
          return (
            <Post
              post={post}
              isFirstFeatured={index === 0 && post.isFeatured}
              key={post._id}
            />
          )
        })}
      </div>
    </section>
  )
}

export default PostList
