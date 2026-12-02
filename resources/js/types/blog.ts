export interface Blog {
  id: number;
  title: string;
  slug: string;
  postdate: string;
  image: string | null;
  short: string;
  body: string;
  metatitle: string | null;
  metadescription: string | null;
  view_count: number;
  status: number;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  metatitle: string | null;
  metadescription: string | null;
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
}

export interface BlogListResponse {
  status: number;
  message: string;
  Total_Blogs: number;
  Blog_Category: BlogCategory[];
  Blog_Tags: BlogTag[];
  Blogs: Blog[];
  Latest_Blogs: Blog[];
}
