import { LeftIcon, RightIcon } from "@/components/icons";
import { SelectControl } from "@/components/molecules/select-control/select-control";
import { TimeRange } from "@/types/spotify";
import { type ReactNode, useRef } from "react";
import { ItemContainer, Navigation, ScrollContainer } from "./scroll.styled";

interface Props {
  children: ReactNode;
  term: TimeRange;
  setTerm: (term: TimeRange) => void;
}

export const Scroll = ({ children, term, setTerm }: Props) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left:
          direction === "left"
            ? currentScroll - scrollAmount
            : currentScroll + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <SelectControl value={term} onChange={(v) => setTerm(v as TimeRange)} />
      <ScrollContainer ref={scrollContainerRef}>
        <ItemContainer>{children}</ItemContainer>
      </ScrollContainer>

      <Navigation>
        <button id="scroll-left" onClick={() => handleScroll("left")}>
          <LeftIcon />
          Scroll Left
        </button>
        <button id="scroll-right" onClick={() => handleScroll("right")}>
          Scroll Right
          <RightIcon />
        </button>
      </Navigation>
    </>
  );
};
