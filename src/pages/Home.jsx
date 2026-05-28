import { useEffect, useState } from 'react'
import { mockPosts } from '../data/mockData'
import Hero from '../components/hero/Hero'
import PostList from '../components/post/PostList'
import { RotateCw } from 'react-feather'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setTimeout(() => {
      setPosts(mockPosts)
      setCargando(false)
      setError(mockPosts.length === 0)
    }, 1000)
  }, [])

  return (
    <>
      <Hero />

      <main>
        {cargando && (
          <div className="flex justify-center items-center gap-3 py-5 text-gray-400">
            <RotateCw className="animate-spin" />
            <p>Cargando posts...</p>
          </div>
        )}

        {error && (
          <p className="text-red-500 text-center py-5">
            Ocurrió un error cargando los posts :(
          </p>
        )}

        {!cargando && !error && (
          <>
            <PostList
              posts={posts.filter((p) => p.isFeatured)}
              className={'grid grid-cols-2 gap-x-7 gap-y-4 my-10'}
            />
            <PostList
              posts={posts.filter((p) => !p.isFeatured).reverse()}
              header={'Articulos recientes'}
              className={'flex flex-col gap-y-10 pb-10'}
            />
          </>
        )}
      </main>
    </>
  )
}

export default Home
