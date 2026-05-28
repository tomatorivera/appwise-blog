import { useParams } from 'react-router-dom'
import { mockComments, mockPosts } from '../data/mockData'
import { Bookmark } from 'react-feather'
import AuthorCard from '../components/author/AuthorCard'
import CommentList from '../components/comments/CommentList'
import CategoriesFilter from '../components/filters/CategoriesFilter'
import SearchFilter from '../components/filters/SearchFilter'
import PostDetailHeader from '../components/post/PostDetailHeader'
import Sidebar from '../components/sidebar/Sidebar'
import SidebarSection from '../components/sidebar/SidebarSection'
import NotFound from './NotFound'

const PostDetail = () => {
  const { slug } = useParams()

  const post = mockPosts.find((post) => post.slug === slug)
  const comments = post
    ? mockComments.filter((comment) => comment.postId == post._id)
    : []

  return (
    <>
      {!post && <NotFound />}

      {post && (
        <div className="grid grid-cols-[1fr_auto] gap-y-8 gap-x-15">
          <PostDetailHeader post={post} />

          <main
            className="flex flex-col gap-4"
            dangerouslySetInnerHTML={{
              __html: post.content,
            }}
          />

          <Sidebar className="w-106.25">
            <SidebarSection title="Autor">
              <AuthorCard user={post.user} />
            </SidebarSection>
            <SidebarSection title="Acciones">
              <button className="cursor-pointer">
                <Bookmark className="text-gray-700 hover:text-gray-500 transition-colors" />
              </button>
            </SidebarSection>
            <SidebarSection title="Categorías">
              <CategoriesFilter />
            </SidebarSection>
            <SidebarSection title="Buscar">
              <SearchFilter />
            </SidebarSection>
          </Sidebar>

          <CommentList comments={comments} className="col-span-2" />
        </div>
      )}
    </>
  )
}

export default PostDetail
