"use server";

import Link from "next/link";
import { Card, CardBody, CardFooter, CardHeader } from "@nextui-org/card";

import { title } from "@/components/primitives";
import { getAllPosts } from "@/lib/api";

export default async function Page() {
  const allPosts = getAllPosts();

  return (
    <div>
      <p className={title()}>Blog</p>

      <ul className="grid grid-flow-row-dense md:grid-cols-4 sm:grid-cols-1 gap-4 py-4">
        {allPosts.map((post, index) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              <Card className="min-w-[100px] min-h-[100px] max-w-[300px] shadow-lg border-collapse border-2 dark:border-white border-black dark:shadow-slate-300 shadow-slate-600">
                <CardHeader className="font-semibold text-xl">
                  #{index + 1}
                </CardHeader>
                <CardBody className="font-semibold text-lg">
                  {post.title}
                </CardBody>
                <CardFooter>
                  <p>Posted: {new Date(post.date).toLocaleString()}</p>
                </CardFooter>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
      {allPosts.length === 0 && (
        <p className="text-lg">
          No blog posts found. Check back again later...
        </p>
      )}
    </div>
  );
}
