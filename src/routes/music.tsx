import { WEB_HOST } from "@/lib/constants";
import { AudioStreamer } from "@/components/atoms/audio-streamer/audio-streamer";
import { Group } from "@/components/atoms/group";
import { Anchor } from "@/components/molecules/anchor";
import { forPhoneOnly, forTabletOnly } from "@/styles/abstracts/mixins.styled";
import { Page, Panel } from "@/styles/routes/blog.styled";
import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const title = "Music | Michael Savage";
const description =
  "Collection of tracks on SoundCloud and DJ mixes streamed from Archive.org, with waveforms generated using Wavesurfer.js.";
const url = `https://${WEB_HOST}/music`;

export const Route = createFileRoute("/music")({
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

const mixes = [
  {
    title: "B2B House Party Mix",
    date: "29 Aug 2025",
    description:
      "A 3 hour B2B mix of house, hard house, uk bass, and more. In the 120bpm - 140bpm range with tracks from the likes of Pangaea, Mall grab, and more.",
    audioUrl:
      "https://ia600907.us.archive.org/10/items/29-aug-b-2b-mix_202508/29-aug-b2b-mix.mp3",
    waveFormData: "/mixes/29-aug-b2b-mix.json",
    externalUrl:
      "https://www.mixcloud.com/michaelsaverage/house-party-b2b-mix/",
  },
  {
    title: "Plant Bass'd Organica",
    date: "7 Oct 2023",
    description:
      "Partially recorded mix of the Plant Bass'd Organica DJ night in Galway with Lushed b2b Michael Average.",
    audioUrl:
      "https://ia800900.us.archive.org/29/items/organica-7-10-23/organica-7-10-23.wav",
    waveFormData: "/mixes/7-oct-23-mix.json",
    externalUrl:
      "https://www.mixcloud.com/michaelsaverage/organica-71023-lushed-b2b-michael-average/",
  },
  {
    title: "Exceptional Dance Music",
    date: "31 May 2026",
    description:
      "An at-home Sunday afternoon mix of bassy music I've been enjoying lately. Jumping from 120bpm up to 174bpm, with tracks from the likes of O'Flynn, Joy Orbison, and more.",
    audioUrl:
      "https://ia601905.us.archive.org/33/items/exceptional-dance-music-mix-31-may-2026/01%20exceptional%20dance%20music%20mix%2031%20may%202026.wav",
    waveFormData: "/mixes/31-may-2026.json",
    externalUrl:
      "https://www.mixcloud.com/michaelsaverage/exceptional-dance-music/",
  },
  {
    title: "Bcombinator Terrace Sunset Mix",
    date: "23 July 2026",
    description:
      "Post-work terrace house mix for Bcombinator Networking. Corporate friendly house music, e.g. ANOTR, Fred Again..., MAKEZ.",
    audioUrl:
      "https://ia601904.us.archive.org/18/items/bcombinato_terrace_23_7_26/bcombinato_terrace_23_7_26.wav",
    waveFormData: "/mixes/23-july-2026.json",
    externalUrl:
      "https://www.mixcloud.com/michaelsaverage/bcombs-terrace-sunset-vibe/",
  },
];

const soundcloudTracks = [
  "https://soundcloud.com/user-539927634-768243942/sound-challenge-week-1-12-11",
  "https://soundcloud.com/user-539927634-768243942/alligator-holder",
  "https://soundcloud.com/user-539927634-768243942/bitchin-love",
  "https://soundcloud.com/user-539927634-768243942/dehli-store",
  "https://soundcloud.com/user-539927634-768243942/you-stink-i-rule",
];

const tabs = [
  { id: "tracks", label: "Tracks" },
  { id: "mixes", label: "Mixes" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const TabList = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-top: 0.5rem;
  border-bottom: 1px solid var(--color-gray400);
`;

const Tab = styled.button<{ $active: boolean }>`
  padding: 0.5rem 0;
  margin-bottom: -1px;
  background: none;
  border: none;
  border-bottom: 2px solid
    ${({ $active }) => ($active ? "var(--color-black)" : "transparent")};
  color: ${({ $active }) =>
    $active ? "var(--color-black)" : "var(--color-gray400)"};
  font: inherit;
  cursor: pointer;

  &:hover {
    color: var(--color-black);
  }
`;

const TabPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
`;

const soundcloudPlayerSrc = (trackUrl: string) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&show_comments=false&show_teaser=false`;

const linkStyle = css`
  display: flex;
  align-items: center;
  flex-direction: row-reverse;
  gap: 0.25rem;

  img {
    width: 3rem;
    height: 3rem;
    transition: rotate 0.2s ease-in-out;
  }

  &:hover {
    text-decoration: underline;
    img {
      rotate: 12deg;
    }
  }

  ${forTabletOnly(css`
    font-size: 0.875rem;

    img {
      width: 2rem;
      height: 2rem;
    }
  `)}

  ${forPhoneOnly(css`
    a > span {
      display: none;
    }
  `)}
`;

function RouteComponent() {
  const [activeTab, setActiveTab] = useState<TabId>("tracks");

  return (
    <Page>
      <Panel>
        <Group
          gap="0.25rem 0.25rem"
          align="center"
          wrap="wrap"
          css={css`
            margin-bottom: 0.5rem;
          `}
        >
          <h1 style={{ marginRight: "auto" }}>Music</h1>
          <Anchor
            variant="text"
            link="https://www.mixcloud.com/michaelsaverage/"
            icon={<img src="/media/mixcloud.svg" alt="Mixcloud" />}
            text="Mixcloud"
            style={linkStyle}
            isExternal
          />

          <Anchor
            variant="text"
            link="https://soundcloud.com/plantbassdworld"
            icon={<img src="/media/soundcloud.svg" alt="SoundCloud" />}
            text="SoundCloud"
            style={linkStyle}
            isExternal
          />
        </Group>

        <p>
          {description} I use Ableton to try create electronic music when I can.
          I know the tracks are pretty limited, but they&apos;re a fun way to
          express myself.
        </p>

        <TabList role="tablist">
          {tabs.map(({ id, label }) => (
            <Tab
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={activeTab === id}
              aria-controls={`panel-${id}`}
              $active={activeTab === id}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </Tab>
          ))}
        </TabList>

        <TabPanel
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
        >
          {activeTab === "tracks"
            ? soundcloudTracks.map((trackUrl) => (
                <iframe
                  key={trackUrl}
                  title={`SoundCloud player: ${trackUrl.split("/").pop()}`}
                  src={soundcloudPlayerSrc(trackUrl)}
                  width="100%"
                  height="166"
                  loading="lazy"
                  allow="autoplay"
                  style={{ border: 0 }}
                />
              ))
            : [...mixes]
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime(),
                )
                .map((mix) => <AudioStreamer key={mix.audioUrl} {...mix} />)}
        </TabPanel>
      </Panel>
    </Page>
  );
}
