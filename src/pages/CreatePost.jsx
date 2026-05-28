import PostCreateForm from '../components/post/PostCreateForm'

const CreatePost = () => {
  return (
    <>
      <header>
        <p className="text-lg font-thin">Crear un nuevo post</p>
        <h1 className="text-gray-400 text-4xl font-semibold my-4">
          Mi historia increíble
        </h1>
      </header>
      <main>
        <PostCreateForm />
      </main>
    </>
  )
}

export default CreatePost
