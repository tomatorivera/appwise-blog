import UserComment from './UserComment'

const CommentList = ({ comments, className }) => {
  return (
    <section className={`flex flex-col gap-5 pb-15 ${className}`}>
      <h2 className="underline text-xl text-gray-700">Comentarios</h2>

      <div className="flex items-center gap-5">
        <textarea
          name="comment"
          id="comment"
          placeholder="Escribe un comentario..."
          className="w-[95%] bg-white p-3 rounded-xl focus:outline-0 focus:border-0"
        ></textarea>
        <button className="bg-blue-800 text-white rounded-xl py-2 px-3">
          Enviar
        </button>
      </div>

      <div className="grid grid-cols-1 gap-y-5">
        {comments.map((comment) => {
          return <UserComment comment={comment} key={comment._id} />
        })}
      </div>
    </section>
  )
}

export default CommentList
