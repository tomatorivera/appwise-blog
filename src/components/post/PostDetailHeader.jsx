import { formatRelativeDate } from '../../utils/DateUtils'

const PostDetailHeader = ({ post }) => {
  return (
    <header className="col-span-2 flex flex-col-reverse lg:flex-row gap-3">
      <section className="flex-1 text-center lg:text-start">
        <h1 className="text-5xl font-semibold">{post.title}</h1>
        <p className="text-gray-400 my-5">
          Escrito por{' '}
          <span className="text-blue-800">{post.user.username}</span> en{' '}
          <span className="text-blue-800">{post.category}</span>{' '}
          {formatRelativeDate(post.createdAt)}
        </p>
        <p className="text-gray-700">{post.desc}</p>
      </section>
      <figure className="w-full rounded-2xl overflow-hidden lg:w-106.25">
        <img src={post.img} className="h-full object-cover mx-auto" alt="" />
      </figure>
    </header>
  )
}

export default PostDetailHeader
