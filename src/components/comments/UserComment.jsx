import { formatRelativeDate } from '../../utils/DateUtils'

const UserComment = ({ comment }) => {
  const { user, createdAt, desc } = comment

  return (
    <article className="flex flex-col gap-y-3 p-4 bg-white rounded-xl">
      <div className="flex items-center gap-3">
        <figure className="overflow-hidden rounded-full w-9">
          <img src={user.img} alt="" />
        </figure>
        <p className="font-semibold">{user.username}</p>
        <p className="text-gray-400">{formatRelativeDate(createdAt)}</p>
        <button className="text-sm text-red-400 cursor-pointer">
          Eliminar
        </button>
      </div>
      <p>{desc}</p>
    </article>
  )
}

export default UserComment
