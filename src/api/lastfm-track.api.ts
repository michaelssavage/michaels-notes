import { WEB_HOST } from "@/lib/constants";
import { LastFmArtistInfo } from "@/types/lastfm";
import { createServerFn } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";
import { env } from "cloudflare:workers";
import { z } from "zod";

const TrackSchema = z.object({
  artist: z.string().min(1),
});

export const getLastFmTrack = createServerFn({ method: "GET" })
  .inputValidator(TrackSchema)
  .handler(async ({ data }): Promise<LastFmArtistInfo> => {
    if (!data.artist) {
      throw new Error("Missing 'artist' query parameter");
    }

    const url = new URL("https://ws.audioscrobbler.com/2.0/");
    url.searchParams.set("method", "artist.getinfo");
    url.searchParams.set("artist", data.artist);
    url.searchParams.set("api_key", env.LASTFM_API_KEY);
    url.searchParams.set("format", "json");

    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": `${WEB_HOST}/1.0 (Last.fm integration)`,
        },
      });

      if (!res.ok) {
        setResponseStatus(res.status);
        throw new Error("Failed to fetch from Last.fm");
      }

      const data: LastFmArtistInfo = await res.json();
      return data;
    } catch (error) {
      console.error("Error fetching Last.fm track:", error);
      setResponseStatus(500);
      const errorMessage =
        error instanceof Error ? error.message : "Internal server error";
      throw new Error(errorMessage);
    }
  });
