import { WEB_HOST } from "@/lib/constants";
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

function withUtm(link: string) {
  if (!/^https?:\/\//.test(link)) return link;
  const url = new URL(link);
  if (url.hostname.replace(/^www\./, "") === WEB_HOST) return link;
  url.searchParams.set("utm_source", WEB_HOST);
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
