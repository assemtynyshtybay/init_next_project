// Dummy imports

import Post from "./_components/Post";
import { getQuates } from "./_lib/posts";

export default async function Page() {
  const posts = (await getQuates()) || [];

  return (
    <ul>
      {posts?.map((post: any) => (
        <Post key={post.id} post={post} />
      ))}
    </ul>
  );
}
