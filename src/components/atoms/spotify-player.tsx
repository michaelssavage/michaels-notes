import styled from "@emotion/styled";

interface SpotifyPlayerProps {
  trackId: string;
  title?: string;
}

const Iframe = styled.iframe`
  width: 100%;
  height: 152px;
  border: 0;
  border-radius: 12px;
`;

export const SpotifyPlayer = ({
  trackId,
  title = "Spotify player",
}: SpotifyPlayerProps) => {
  return (
    <Iframe
      src={`https://open.spotify.com/embed/track/${trackId}`}
      title={title}
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      loading="lazy"
    />
  );
};
