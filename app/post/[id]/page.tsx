import PostClient from './PostClient'

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  await params

  return <PostClient />
}