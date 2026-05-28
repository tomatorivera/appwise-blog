import { mockPosts } from '../../data/mockData'

const PostCreateForm = () => {
  const categories = mockPosts.reduce(
    (acc, post) =>
      acc.includes(post.category) ? acc : acc.concat(post.category),
    []
  )

  return (
    <form className="pt-3 pb-8">
      <section className="mb-5">
        <label htmlFor="category">Elije una categoría:</label>
        <select
          name="category"
          id="category"
          className="bg-white rounded-md p-2 mx-3 shadow-md"
        >
          {categories.map((category, index) => {
            return (
              <option key={index} value={category}>
                {category}
              </option>
            )
          })}
        </select>
      </section>

      <textarea
        name="descriptiion"
        id="description"
        placeholder="Una breve descripción"
        aria-label="Ingresa una descripción para el post"
        className="bg-white w-full p-3 rounded-md shadow-md mb-5"
      ></textarea>

      <textarea
        name="descriptiion"
        id="description"
        placeholder="Contenido del post"
        rows="10"
        aria-label="Ingresa el contenido del post"
        className="bg-white w-full p-3 rounded-md shadow-md mb-5"
      ></textarea>

      <input
        type="submit"
        value="Publicar"
        className="bg-blue-800 text-white rounded-md py-1.5 px-6 cursor-pointer hover:bg-blue-600 transition-colors"
      />
    </form>
  )
}

export default PostCreateForm
