import Link from "next/link";
import { Card, CardBody, CardFooter, CardHeader } from "@nextui-org/card";

import { title } from "@/components/primitives";

interface BlogPost {
  id: number;
  title: string;
  content: string;
  timestamp: number;
}

const blogsPosts: BlogPost[] = [];

export default function Page() {
  return (
    <div>
      <p className={title()}>Blog</p>

      <ul className="grid grid-flow-row-dense md:grid-cols-4 sm:grid-cols-1 gap-4 py-4">
        {blogsPosts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`}>
              <Card className="min-w-[100px] min-h-[100px] max-w-[300px] shadow-large">
                <CardHeader className="font-semibold text-xl">
                  #{post.id}
                </CardHeader>
                <CardBody className="font-semibold text-lg">
                  {post.title}
                </CardBody>
                <CardFooter>
                  <p>Posted: {new Date(post.timestamp).toLocaleString()}</p>
                </CardFooter>
              </Card>
            </Link>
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
