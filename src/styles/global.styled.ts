import { pageTransitions } from "@/styles/abstracts/animations.styled";
import { forBreakAt, forPhoneOnly } from "@/styles/abstracts/mixins.styled";
import { css } from "@emotion/react";

export const underlineStyles = (color: "purple" | "red") => css`
  background-image: linear-gradient(
    transparent calc(100% - 2px),
    ${color === "purple" ? "var(--color-purple)" : "var(--color-red200)"} 2px
  );
  background-position: left bottom;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  transition: background-image 0.25s;
  font-weight: inherit;
  border-radius: 0;

  &:hover {
    background-image: linear-gradient(
      transparent calc(100% - 2px),
      ${color === "purple" ? "var(--color-purple200)" : "var(--color-red300)"}
        2px
    );
  }
`;

export const globalStyles = css`
  ${pageTransitions}

  @font-face {
    font-family: "Rawest";
    src: url("/fonts/rawest.woff2") format("woff2");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  html {
    overscroll-behavior: none;
  }

  body {
    margin: 0;
    padding: 0;
    font-family:
      "Mona Sans",
      -apple-system,
      BlinkMacSystemFont,
      sans-serif;
    overflow-x: hidden;
    min-height: 100vh;
    transition:
      color 0.5s,
      background-color 0.5s;
    font-size: 15px;
    text-rendering: optimizeLegibility;
    -moz-osx-font-smoothing: grayscale;
    background-color: var(--color-yellow);
    color: var(--color-black);
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: "Rawest";
    text-wrap: balance;
    text-transform: uppercase;
  }

  h1 {
    font-size: clamp(1.5rem, 1.1rem + 1.2vw, 2.2rem);
  }

  h2 {
    font-size: clamp(1.2rem, 1rem + 0.9vw, 1.6rem);
  }

  h3 {
    font-size: clamp(1.1rem, 0.95rem + 0.6vw, 1.4rem);
  }

  h4 {
    font-size: clamp(1rem, 0.9rem + 0.4vw, 1.2rem);
  }

  p,
  a {
    font-size: clamp(1rem, 0.9rem + 0.2vw, 1.1rem);
  }

  button:active {
    transform: scale(1.05);
  }

  .date {
    font-size: 0.9rem;
    font-style: italic;
    font-weight: bold;
    color: var(--color-gray400);
  }

  .views {
    font-size: 0.9rem;
    font-style: italic;
    font-weight: bold;
    color: var(--color-gray500);
    display: flex;
    align-items: center;
    gap: 0.25rem;
    flex-direction: row;
    white-space: nowrap;

    svg {
      display: inline-block;
      width: 1.25rem;
      height: 1.25rem;
      flex-shrink: 0;
    }
  }

  .underline {
    cursor: pointer;
    ${underlineStyles("purple")}
  }

  .callout {
    padding: 1rem;
    font-size: 1.2rem;
    width: 100%;
    margin: 0.5rem 0;
    font-weight: 500;
    border-radius: 6px;
    background-color: var(--color-white);

    > p {
      margin: 0;
    }
  }

  .simple-card {
    padding: 1rem;
    margin-bottom: 1rem;
    box-shadow: var(--color-black) 5px 5px;
    background-color: var(--color-blue50);
  }

  ${forPhoneOnly(css`
    .simple-card {
      padding: 0.5rem;
    }
  `)}

  .popover-card {
    max-width: 600px;
    padding: 1rem;
    background-color: var(--color-yellow);
    border: 1px solid var(--color-blue200);
  }

  .three-grid-columns {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0 1rem;

    ${forBreakAt({
      breakpoint: 1200,
      styles: css`
        grid-template-columns: 1fr;
      `,
    })}
  }

  .two-grid-columns {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0 1rem;

    ${forBreakAt({
      breakpoint: 1200,
      styles: css`
        grid-template-columns: 1fr;
      `,
    })}
  }

  .map-popup {
    width: 200px;
  }

  .visually-hidden {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }
`;
