"use client";

import { PostMetadata } from "@/lib/posts";
import { Delete } from "lucide-react";
import { useState } from "react";
import Posts from "./Posts";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";

interface Props {
  posts: PostMetadata[];
}

export default function PostsWithSearch({ posts }: Props) {
  const [query, setQuery] = useState("");
  const filtered = posts.filter((post) =>
    post.title?.toLowerCase().includes(query.toLowerCase()),
  );

  const resetFilter = () => setQuery("");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-lg items-center gap-3">
        <Input
          type="text"
          placeholder="Search something..."
          aria-label="Search posts"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button
          variant="outline"
          className="h-12 px-4"
          onClick={resetFilter}
          disabled={query.length === 0}
        >
          Clear
          <Delete className="ml-2 size-4" />
        </Button>
      </div>

      {filtered.length > 0 ? (
        <Posts posts={filtered} />
      ) : (
        <p className="text-muted-foreground">No posts match that search.</p>
      )}
    </div>
  );
}
