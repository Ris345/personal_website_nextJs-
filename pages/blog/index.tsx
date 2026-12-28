import type { GetStaticProps } from "next"
import Link from "next/link"
import { NextSeo } from "next-seo"

import { SectionTitle } from "../../components/SectionTitle"
import * as style from "../../styles/blog.css"
import { getAllPostMeta, type PostMeta } from "../../lib/posts"

const SITE_URL = "https://rishavacharya.dev"
const TITLE = "Blog | Rishav Acharya"
const DESCRIPTION =
  "Rishav Acharya on infrastructure, AI, and the conferences that leave an impact."

interface BlogIndexProps {
  posts: PostMeta[]
}

export default function BlogIndex({ posts }: BlogIndexProps) {
  return (
    <>
      <NextSeo
        title={TITLE}
        description={DESCRIPTION}
        canonical={`${SITE_URL}/blog`}
        openGraph={{
          type: "website",
          url: `${SITE_URL}/blog`,
          title: TITLE,
          description: DESCRIPTION,
        }}
      />
      <div className={style.page}>
        <SectionTitle number="02." title="Blog" align="left" />
        <p className={style.intro}>
          I write about infrastructure, AI, and the conferences that have left
          an impact on me.
        </p>

        {posts.length === 0 ? (
          <p className={style.empty}>Coming soon</p>
        ) : (
          <ul className={style.homeList}>
            {posts.map((post) => (
              <li className={style.homeListItem} key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className={style.homeListTitle}
                >
                  <strong>{post.title}</strong>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export const getStaticProps: GetStaticProps<BlogIndexProps> = async () => {
  return { props: { posts: getAllPostMeta() } }
}
