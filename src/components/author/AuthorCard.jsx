import { Link } from 'react-router-dom'
import { mockPosts } from '../../data/mockData'

const AuthorCard = ({ user }) => {
  const { _id, username, img, bio } = user
  const authorPosts = mockPosts.filter((p) => p.user._id == _id)

  return (
    <article>
      <section className="flex items-center gap-4">
        <figure className="overflow-hidden rounded-full w-10">
          <img src={img} alt="" />
        </figure>
        <p className="text-blue-800">{username}</p>
      </section>

      <p className="my-3 text-gray-600">{bio}</p>

      <section className="grid grid-cols-2 gap-2">
        {authorPosts.map((post) => {
          return (
            <Link
              key={post._id}
              to={`/blog/${post.slug}`}
              className="w-full cursor-pointer"
            >
              <img
                src={post.img}
                alt={`Enlace al post "${post.title}"`}
                title={`Enlace al post "${post.title}"`}
                className="rounded-sm"
              />
            </Link>
          )
        })}
      </section>
    </article>
  )
}

export default AuthorCard
