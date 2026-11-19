import { getTopTracks } from "@/api/top-tracks.api";
import { ExternalLinkIcon } from "@/components/icons";
import { Scroll } from "@/components/molecules/scroll/scroll";
import { getContrastYIQ, getRandomColor } from "@/lib/colors";
import type { ITopTrack, TimeRange } from "@/types/spotify";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState } from "react";
import { TopTrackSkeleton } from "./top-track-skeleton";
import {
  ArtistName,
  Card,
  ComponentWrapper,
  Title,
  TrackName,
} from "./top-tracks.styled";

const TopTracks = () => {
  const [term, setTerm] = useState<TimeRange>("short_term");
  const topTracksFn = useServerFn(getTopTracks);

  const { data, isLoading } = useQuery<Array<ITopTrack>>({
    queryKey: ["top-tracks", term],
    queryFn: () => topTracksFn({ data: { time_range: term } }),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const trackColors = useMemo(() => {
    if (!data) return new Map();

    return new Map(
      data.map((track) => {
        const color = getRandomColor();
        return [track.name, { color, contrastColor: getContrastYIQ(color) }];
      }),
    );
  }, [data]);

  if (!isLoading && (!data || data.length === 0 || !Array.isArray(data))) {
    return <div>No tracks available</div>;
  }

  return (
    <ComponentWrapper>
      <Title>Most played tracks:</Title>
      <Scroll term={term} setTerm={setTerm}>
        {isLoading || !data ? (
          <TopTrackSkeleton />
        ) : (
          data.map((track) => {
            const { color, contrastColor } = trackColors.get(track.name)!;

            return (
              <Card
                key={track.name}
                to={track.url}
                color={color}
                contrastColor={contrastColor}
              >
                <ExternalLinkIcon />
                <TrackName>{track.name}</TrackName>
                <ArtistName>{track.artists}</ArtistName>
              </Card>
            );
          })
        )}
      </Scroll>
    </ComponentWrapper>
  );
};

export default TopTracks;
