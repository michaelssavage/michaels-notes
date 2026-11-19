import BiteSkeleton from "../bite/bite-skeleton";
import PostSkeleton from "../post/post-skeleton";

export default function PostsLoadingSkeleton() {
  return (
    <>
      <PostSkeleton />
      <BiteSkeleton />
      <PostSkeleton />
      <PostSkeleton />
      <BiteSkeleton />
      <PostSkeleton />
    </>
  );
}
