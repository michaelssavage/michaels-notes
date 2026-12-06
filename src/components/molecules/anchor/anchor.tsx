import type { SerializedStyles } from "@emotion/react";
import { memo, type ReactElement } from "react";
import { LinkStyle } from "./anchor.styled";

export type AnchorVariants =
  | "button"
  | "outline"
  | "link"
  | "text"
  | "header"
  | "footer";

const SITE_HOST = "michaelsavage.ie";

function withUtm(link: string) {
  if (!/^https?:\/\//.test(link)) return link;
  const url = new URL(link);
  if (url.hostname.replace(/^www\./, "") === SITE_HOST) return link;
  url.searchParams.set("utm_source", SITE_HOST);
  return url.toString();
}

interface Props {
  id?: string;
  link: string;
  text?: string;
  isExternal?: boolean;
  variant?: AnchorVariants;
  icon?: ReactElement;
  style?: SerializedStyles;
}

export const Anchor = memo(
  ({
    id,
    link,
    text,
    icon,
    isExternal = false,
    variant = "button",
    style,
  }: Props) => {
    return (
      <LinkStyle
        id={id}
        to={isExternal ? withUtm(link) : link}
        variant={variant}
        rel={isExternal ? "noopener noreferrer" : undefined}
        target={isExternal ? "_blank" : undefined}
        style={style}
      >
        {icon} <span>{text ? text : link}</span>
      </LinkStyle>
    );
  },
);

Anchor.displayName = "Anchor";
