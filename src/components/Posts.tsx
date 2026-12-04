import { PostMetadata } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface Props {
  posts: PostMetadata[];
}

export default function Posts({ posts }: Props) {
  return (
    posts.length > 0 && (
      <ul className="border-b">
        {posts.map((post) => (
          <li key={post.slug} className="border-t">
            <Link
              href={`/blog/${post.slug}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[130px_minmax(0,1fr)_auto]"
            >
              {post.publishedAt && (
                <time className="col-span-2 whitespace-nowrap text-sm text-muted-foreground sm:col-span-1">
                  {formatDate(post.publishedAt)}
                </time>
              )}
              <div className="sm:col-start-2">
                <h3 className="text-lg font-semibold transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="line-clamp-2 text-[15px] text-muted-foreground">
                  {post.summary}
                </p>
              </div>
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    )
  );
}
