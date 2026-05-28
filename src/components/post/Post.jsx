import { Link } from 'react-router-dom'
import { formatRelativeDate } from '../../utils/DateUtils'

const Post = ({ post, isFirstFeatured = false }) => {
  const { _id, title, category, createdAt, img, isFeatured, desc, user, slug } =
    post

  return (
    <article
      className={`
      flex 
      ${isFirstFeatured && 'flex-col row-span-3'} 
      ${isFeatured ? 'gap-3' : 'gap-x-6'}
    `}
    >
      <figure
        className={`
        rounded-3xl overflow-hidden 
        ${!isFirstFeatured && 'w-1/3'}
      `}
      >
        <img src={img} className="h-full object-cover" alt="" />
      </figure>
      <div
        className={`
        flex-1 flex flex-col gap-2 
        ${!isFeatured && 'flex-col-reverse justify-center'}
      `}
      >
        <div
          className={`
          flex gap-3 
          ${!isFeatured && 'flex-col'}
        `}
        >
          {isFeatured && (
            <>
              <p className="font-semibold">{String(_id).padStart(2, '0')}.</p>
              <p className="text-blue-800">{category}</p>
              <p className="text-gray-400">{formatRelativeDate(createdAt)}</p>
            </>
          )}

          {!isFeatured && (
            <>
              <p className="text-gray-400">
                Escrito por{' '}
                <span className="text-blue-800">{user.username}</span> en{' '}
                <span className="text-blue-800">{category}</span>{' '}
                {formatRelativeDate(createdAt)}
              </p>
              <p>{desc}</p>
              <Link
                className="text-blue-800 underline text-start cursor-pointer"
                to={`/blog/${slug}`}
              >
                Leer más
              </Link>
            </>
          )}
        </div>
        <h3
          className={`${
            isFirstFeatured
              ? 'font-bold text-3xl leading-none'
              : isFeatured
                ? 'leading-[1.1] text-2xl'
                : 'leading-[1.1] font-semibold text-4xl'
          }
        `}
        >
          <Link className="text-start cursor-pointer" to={`/blog/${slug}`}>
            {title}
          </Link>
        </h3>
      </div>
    </article>
  )
}

export default Post
