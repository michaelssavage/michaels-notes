import { WEB_HOST } from "@/lib/constants";
import { Player } from "@/components/atoms/player";
import { Anchor } from "@/components/molecules/anchor";
import felineImg from "@/content/doodles/feline.png";
import { Heading, Page } from "@/styles/routes/blog.styled";
import { MiscContainer } from "@/styles/routes/routes.styled";
import styled from "@emotion/styled";
import { Link, createFileRoute } from "@tanstack/react-router";

const title = "Things | Michael Savage";
const description = "A collection of things I've made, used, or found useful.";
const url = `https://${WEB_HOST}/things`;

interface ContentItem {
  id: string;
  title: string | React.ReactNode;
  link?: string;
  description: React.ReactNode;
  image?: string;
  imageAlt?: string;
  fullWidth?: boolean;
  containImage?: boolean;
}

const BlockLink = styled(Link)`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

const Grid = styled.div`
  columns: 1;
  column-gap: 1.5rem;

  @media (min-width: 768px) {
    columns: 2;
  }

  @media (min-width: 1200px) {
    columns: 3;
  }
`;

const Card = styled.div<{ fullWidth?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  break-inside: avoid;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: var(--color-white);
  border: 1px solid var(--color-black);
  box-shadow: var(--color-black) 5px 5px;
  transition: transform 0.3s ease;
  ${({ fullWidth }) => fullWidth && "column-span: all;"}

  h3 {
    font-weight: 600;
    color: var(--color-black);
    font-size: clamp(1rem, 0.9rem + 0.4vw, 1.2rem);
  }

  &:hover {
    transform: translateY(-2px);
  }
`;

const CardImage = styled.img<{ cover?: boolean }>`
  display: block;
  width: calc(100% + 2rem);
  max-width: none;
  ${({ cover }) => cover && "aspect-ratio: 16 / 9; object-fit: cover;"}
  margin: -1rem -1rem 0.5rem;
  border-bottom: 1px solid var(--color-black);
`;

export const Route = createFileRoute("/things")({
  component: RouteComponent,
  head: () => ({
    link: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { property: "og:title", content: title },
      { property: "og:url", content: url },
      { name: "description", content: description },
      { property: "og:description", content: description },
    ],
  }),
});

const content: ContentItem[] = [
  {
    id: "spanish-worksheets",
    title: "Spanish Worksheets",
    link: "/worksheets",
    description: (
      <p>
        Interactive Spanish & Catalan homework generated every two days. Read
        more in my{" "}
        <Anchor link="/blog/learning-spanish" text="blog post" variant="link" />
        .
      </p>
    ),
  },

  {
    id: "gifts",
    title: "Gift Guide",
    link: "/gifts",
    image: "/things/gift.jpg",
    imageAlt: "A wrapped gift",
    description: (
      <p>
        I&apos;m trying to be better at giving gifts! Maybe you&apos;ll find
        something useful here.
      </p>
    ),
  },

  {
    id: "doodles",
    title: "Doodles",
    link: "/doodles",
    image: felineImg,
    imageAlt: "A doodle of a cat",
    containImage: true,
    description: <p>Tattoo ideas and really bad jokes.</p>,
  },

  {
    id: "tracks-and-mixes",
    title: "Music",
    link: "/music",
    description: (
      <p>
        A collection of tracks on SoundCloud and DJ mixes streamed from
        Archive.org, with waveforms generated using wavesurfer.js.
      </p>
    ),
  },

  {
    id: "barcelona-guide",
    title: "Barcelona guide",
    link: "/guide/barcelona",
    image: "/things/barcelona.avif",
    imageAlt: "Bunkers del Carmel overlooking Barcelona",
    description: (
      <p>
        Things to do and see, activities, live music venues, and other fun
        things that aren&apos;t so obvious. Inspired by{" "}
        <Anchor
          link="https://www.atlasobscura.com/things-to-do/barcelona-spain/"
          text="Atlas Obscura"
          variant="link"
          isExternal
        />
        .
      </p>
    ),
  },

  {
    id: "rekordbox-text-prettifier",
    title: "Rekordbox text prettifier",
    link: "/pretty-text",
    description: (
      <p>
        A utility function for formatting exported setlists from Rekordbox.
        Useful for adding the tracklist to a SoundCloud description, etc.
      </p>
    ),
  },
  {
    id: "dj-background",
    title: (
      <Player
        videoId="zGB_YubjRN8?si=uzfBT05mcp_fz5-4"
        title="Valentine's movie snippets"
      />
    ),
    description: (
      <p className="date">
        A background visual for Valentine&apos;s themed gig using Adobe
        Illustrator.
      </p>
    ),
  },
];

function RouteComponent() {
  return (
    <Page>
      <MiscContainer>
        <Heading>Things I&apos;ve Made</Heading>

        <p>
          Want something built for you? See my{" "}
          <Anchor link="/services" text="services" variant="link" /> page.
        </p>

        <Grid>
          {content.map((item) => (
            <Card key={item.id} fullWidth={item.fullWidth}>
              {item.link && <BlockLink to={item.link} />}
              {item.image && (
                <CardImage
                  src={item.image}
                  alt={item.imageAlt ?? ""}
                  cover={!item.containImage}
                />
              )}
              <h3>{item.title}</h3>
              {item.description}
            </Card>
          ))}
        </Grid>
      </MiscContainer>
    </Page>
  );
}
