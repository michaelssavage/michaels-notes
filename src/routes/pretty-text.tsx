import { WEB_HOST } from "@/lib/constants";
import { Group } from "@/components/atoms/group";
import { Checkbox } from "@/components/form/checkbox";
import { CopyIcon, GithubIcon } from "@/components/icons";
import { Anchor } from "@/components/molecules/anchor";
import { Button } from "@/components/molecules/button";
import { buttonWithIconStyles } from "@/components/molecules/button/button.styled";
import { Picture } from "@/components/molecules/picture";
import { exampleRekordboxText } from "@/lib/utils";
import { Page, Panel } from "@/styles/routes/blog.styled";
import {
  AboutSection,
  copyButtonStyles,
  DragBanner,
  Label,
  StyledTextarea,
  TextareaWrapper,
  Title,
} from "@/styles/routes/rekordbox-prettifier.styled";
import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";

const title = "Rekordbox Prettifier | Michael Savage";
const description =
  "Get the track setlist from a .txt file from Rekordbox after recording a mix.";
const url = `https://${WEB_HOST}/pretty-text`;

export const Route = createFileRoute("/pretty-text")({
  component: RekordboxPrettifier,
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

const formatText = (text: string, withBPM: boolean) => {
  const lines = text.split("\n");
  let formattedLines: string[] = [];

  if (lines.length > 0) {
    const headers = lines[0].split("\t");
    const artistIndex = headers.indexOf("Artist");
    const trackIndex = headers.indexOf("Track Title");
    const bpmIndex = headers.indexOf("BPM");

    if (artistIndex !== -1 && trackIndex !== -1) {
      formattedLines = lines.slice(1).map((line, index) => {
        const songInfo = line.split("\t");
        const artist = songInfo[artistIndex]?.trim() || "";
        const track = songInfo[trackIndex]?.trim() || "";
        const bpm =
          withBPM && bpmIndex !== -1 ? songInfo[bpmIndex]?.trim() : "";

        return `${index + 1}. ${artist} - ${track}${bpm ? ` (${bpm})` : ``}`;
      });
    } else {
      // If the expected headers are not found, return the original text
      return text;
    }
  }

  return formattedLines.join("\n");
};

function RekordboxPrettifier() {
  const isHydrated = useHydrated();
  const [inputText, setInputText] = useState("");
  const [withBPM, setWithBPM] = useState(false);
  const [dragDepth, setDragDepth] = useState(0);
  const isDragging = dragDepth > 0;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(formatText(inputText, withBPM));
    toast.success("Text copied to your clipboard");
  }, [inputText, withBPM]);

  const handlePaste = useCallback(() => setInputText(exampleRekordboxText), []);

  const clearText = useCallback(() => setInputText(""), []);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    // Required for the drop event to fire.
    e.preventDefault();
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragDepth((depth) => depth + 1);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragDepth((depth) => Math.max(0, depth - 1));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragDepth(0);

    const file = e.dataTransfer.files[0];
    if (file && file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (event) => {
        setInputText(event.target?.result as string);
      };
      reader.readAsText(file);
    } else {
      toast.error("Please drop a valid .txt file");
    }
  };

  return (
    <Page
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {isHydrated && isDragging && (
        <DragBanner>
          <h1>Drop your .txt file here to format the Rekordbox setlist!</h1>
        </DragBanner>
      )}
      <Panel>
        <Title>Rekordbox Text Formatter</Title>

        <Group wrap="wrap">
          <TextareaWrapper>
            <Label htmlFor="input">Input Text</Label>
            <StyledTextarea
              id="input"
              placeholder="Paste your text here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <Group align="center">
              <Button text="Paste example text" onClick={handlePaste} />
              <Button
                variant="secondary"
                text="Clear text"
                onClick={clearText}
              />
            </Group>
          </TextareaWrapper>
          <TextareaWrapper>
            <Button
              onClick={handleCopy}
              icon={<CopyIcon size={20} />}
              styles={copyButtonStyles}
            />

            <Label htmlFor="output">Formatted Text</Label>

            <StyledTextarea
              id="output"
              readOnly
              value={formatText(inputText, withBPM)}
            />
            <Group justify="flex-end">
              <Checkbox
                id="bpm-mode"
                onChange={() => setWithBPM(!withBPM)}
                checked={withBPM}
                text="with BPM"
              />
            </Group>
          </TextareaWrapper>
        </Group>

        <AboutSection>
          <h2>About</h2>

          <Picture
            src="/blog/export-playlist.jpg"
            alt="Rekordbox setting to export playlist"
          />
          <p>
            Prettify an exported setlist from Rekordbox after you&apos;re done
            recording. Useful for adding better descriptions to SoundCloud,
            MixCloud etc.
            <br />
            <br />
            Click the <b>Paste example text</b> button to see what the contents
            of an exported .txt file look like. <b>Clear text</b> to start
            entering your own .txt file.
            <br />
            <br />
            For convenience you can drag-and-drop a text file onto the page to
            fill the textarea. You can also copy the formatted text by clicking
            the icon in the top right corner of the textarea.
          </p>

          <Anchor
            link="https://github.com/michaelssavage/Rekordbox-Mix-Setlist"
            icon={<GithubIcon />}
            text="View on Github"
            variant="header"
            style={buttonWithIconStyles}
            isExternal
          />
        </AboutSection>
      </Panel>
    </Page>
  );
}
