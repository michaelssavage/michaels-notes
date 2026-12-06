import { OG_IMAGE, WEB_HOST } from "@/lib/constants";
import { absoluteUrl } from "@/lib/utils";
import { Picture } from "@/components/molecules/picture";
import { getViews, recordView } from "@/api/d1/views.api";
import { getFullPost } from "@/api/posts.api";
import { Group } from "@/components/atoms/group";
import { Markdown } from "@/components/atoms/markdown";
import { EyeIcon } from "@/components/icons";
import { Anchor } from "@/components/molecules/anchor";
import { Loading } from "@/components/molecules/loading";
import { Menu } from "@/components/molecules/menu/menu";
import { usePosts } from "@/hooks/use-posts.hook";
import {
  Article,
  Content,
  Header,
  MovieInfo,
} from "@/styles/routes/blog.styled";
import type { IReview } from "@/types/post";
import { css } from "@emotion/react";
import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import "highlight.js/styles/monokai.css";
import { Suspense, useEffect, useState } from "react";

const title = "Review | Michael Savage";
const description =
  "Movie reviews, critiques, and general ramblings of new media I watch.";
const url = `https://${WEB_HOST}/review`;

export const Route = createFileRoute("/review/$slug")({
  component: Slug,
  loader: async ({ params }) => {
    const [post, { count }] = await Promise.all([
      getFullPost({ data: { category: "reviews", slug: params.slug } }),
      getViews({ data: { slug: params.slug, category: "reviews" } }),
    ]);
    return { post: post as IReview, views: count };
  },
  head: ({ loaderData: d }) => ({
    link: [{ rel: "canonical", href: `${url}/${d?.post?.slug}` }],
    meta: [
      { title: d?.post?.title || title },
      { property: "og:title", content: d?.post?.title || title },
      { property: "og:url", content: `${url}/${d?.post?.slug}` },
      { name: "description", content: d?.post?.description || description },
      {
        property: "og:description",
        content: d?.post?.description || description,
      },
      { property: "og:type", content: "article" },
      { property: "article:published_time", content: d?.post?.date || "" },
      { property: "article:author", content: "Michael Savage" },
      {
        property: "og:image",
        content: d?.post?.image ? absoluteUrl(d.post.image) : OG_IMAGE,
      },
    ],
  }),
  pendingComponent: () => (
    <Article height="90vh">
      <Loading />
    </Article>
  ),
});

function Slug() {
  const [open, setOpen] = useState(false);

  const { slug } = Route.useParams();
  const { post, views } = Route.useLoaderData();
  const posts = usePosts("reviews");

  const sidebar = posts.filter((p) => p.slug !== post.slug);

  useEffect(() => {
    recordView({ data: { slug, category: "reviews" } });
  }, [slug]);

  return (
    <Article>
      <Suspense fallback={<Loading />}>
        <Menu<IReview>
          target="review"
          items={sidebar}
          open={open}
          setOpen={setOpen}
        />

        <Group justify="space-between" align="flex-start" wrap="wrap">
          <p className="date">
            {post.date}{" "}
            {post.lastUpdated ? `(Updated ${post.lastUpdated})` : ""}
          </p>
          <p className="views">
            <EyeIcon /> {views} {views === 1 ? "view" : "views"}
          </p>
        </Group>
        <Content>
          <Header>{post.title}</Header>
          <MovieInfo>
            Directed by {post.director} ({post.releaseYear})
          </MovieInfo>
          <section>
            <Picture
              src={post.image}
              alt={post.title}
              caption={post.imageCaption}
            />
            <ClientOnly>
              <Markdown content={post} />
            </ClientOnly>
          </section>
          <Anchor
            text="Letterboxd Link"
            link="https://letterboxd.com/ottobio"
            style={css`
              width: fit-content;
            `}
            isExternal
          />
        </Content>
      </Suspense>
    </Article>
  );
}
