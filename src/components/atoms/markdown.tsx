import { BlockQuote } from "@/components/content/block-quote";
import { H1 } from "@/components/content/h1";
import { H2 } from "@/components/content/h2";
import { H3 } from "@/components/content/h3";
import { InlineCode } from "@/components/content/inline-code";
import { OrderedList } from "@/components/content/ordered-list";
import { Paragraph } from "@/components/content/paragraph";
import { Pre } from "@/components/content/pre";
import { Table, Tbody, Td, Th, Thead, Tr } from "@/components/content/table";
import { UnorderedList } from "@/components/content/unordered-list";
import { Anchor } from "@/components/molecules/anchor";
import { FillInTheBlank } from "@/components/molecules/fill-the-blank/fill-the-blank";
import { Picture } from "@/components/molecules/picture";
import { TranslateTheSentence } from "@/components/molecules/translate-the-sentence";
import { CurrentPlay } from "@/components/spotify-current-play/current-play";
import { ImgPositioner } from "@/styles/routes/blog.styled";
import { MDXProvider, useMDXComponents } from "@mdx-js/react";
import { getMDXComponent } from "mdx-bundler/client";
import { useMemo } from "react";
import { Board } from "./board";
import { Floating } from "./floating";
import { Group } from "./group";
import { Player } from "./player";
import { SpotifyPlayer } from "./spotify-player";

const MDX_GLOBAL_CONFIG = {
  MdxJsReact: {
    useMDXComponents,
  },
};

const components = {
  Picture,
  Anchor,
  Board,
  table: Table,
  thead: Thead,
  tbody: Tbody,
  tr: Tr,
  th: Th,
  td: Td,
  p: Paragraph,
  ol: OrderedList,
  ul: UnorderedList,
  h1: H1,
  h2: H2,
  h3: H3,
  blockquote: BlockQuote,
  pre: Pre,
  code: InlineCode,
  ImgPositioner,
  CurrentPlay,
  Player,
  SpotifyPlayer,
  Group,
  Floating,
  FillInTheBlank,
  TranslateTheSentence,
};

interface MarkdownProps {
  content: {
    code: string;
    title: string;
    description: string;
  };
}

export const Markdown = ({ content }: MarkdownProps) => {
  const Component = useMemo(() => {
    try {
      return getMDXComponent(content.code, MDX_GLOBAL_CONFIG);
    } catch (error) {
      console.error("Error parsing MDX component:", error);
      const ErrorComponent = () => <div>Error loading content</div>;
      ErrorComponent.displayName = "MDXErrorComponent";
      return ErrorComponent;
    }
  }, [content]);

  return (
    <MDXProvider components={components}>
      <Component title={content.title} description={content.description} />
    </MDXProvider>
  );
};
