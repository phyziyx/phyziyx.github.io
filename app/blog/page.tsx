import Link from "next/link";

import { title } from "@/components/primitives";

interface BlogPost {
  id: number;
  title: string;
  content: string;
}

const blogsPosts: BlogPost[] = [];

export default function Page() {
  return (
    <div>
      <p className={title()}>Blog</p>

      <ul>
        {blogsPosts.map((post) => (
          <li key={post.id}>
            <Link href="/blog/{post.id}">{`#${title} - ${title}`}</Link>
          </li>
        ))}
      </ul>
      {blogsPosts.length === 0 && (
        <p className="text-lg">
          No blog posts found. Check back again later...
        </p>
      )}
    </div>
  );
}
