import type { BlogCategorySlug, BlogPost } from "@/lib/blogTypes";
import { BATCH_1_PART_A } from "./batch1a";
import { BATCH_1_PART_B } from "./batch1b";
import { BATCH_2_PART_A } from "./batch2a";
import { BATCH_2_PART_B } from "./batch2b";
import { BATCH_3_PART_A } from "./batch3a";
import { BATCH_3_PART_B } from "./batch3b";
import { BATCH_3_PART_C } from "./batch3c";
import { BATCH_3_PART_D } from "./batch3d";
import { BATCH_4_PART_A } from "./batch4a";
import { BATCH_4_PART_B } from "./batch4b";
import { BATCH_4_PART_C } from "./batch4c";
import { BATCH_4_PART_D } from "./batch4d";
import { BATCH_5_PART_A } from "./batch5a";
import { BATCH_5_PART_B } from "./batch5b";
import { BATCH_5_PART_C } from "./batch5c";
import { BATCH_5_PART_D } from "./batch5d";

export const ALL_BLOG_POSTS: BlogPost[] = [
  ...BATCH_1_PART_A,
  ...BATCH_1_PART_B,
  ...BATCH_2_PART_A,
  ...BATCH_2_PART_B,
  ...BATCH_3_PART_A,
  ...BATCH_3_PART_B,
  ...BATCH_3_PART_C,
  ...BATCH_3_PART_D,
  ...BATCH_4_PART_A,
  ...BATCH_4_PART_B,
  ...BATCH_4_PART_C,
  ...BATCH_4_PART_D,
  ...BATCH_5_PART_A,
  ...BATCH_5_PART_B,
  ...BATCH_5_PART_C,
  ...BATCH_5_PART_D,
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return ALL_BLOG_POSTS.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: BlogCategorySlug): BlogPost[] {
  return ALL_BLOG_POSTS.filter((post) => post.category === category);
}

export function getRelatedPosts(post: BlogPost, limit = 4): BlogPost[] {
  const sameCategory = ALL_BLOG_POSTS.filter(
    (candidate) => candidate.category === post.category && candidate.slug !== post.slug
  );
  return sameCategory.slice(0, limit);
}
