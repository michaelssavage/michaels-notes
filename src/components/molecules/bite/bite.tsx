import type { IBite } from "@/types/post";
import { BiteItem, Text, Year } from "./bite.styled";

export const Bite = ({ slug, date, description, type }: IBite) => {
  return (
    <BiteItem tabIndex={0} role="group" aria-label={slug.replaceAll("-", " ")}>
      <Year>{type}</Year>
      <Text>
        <p data-id="description">{description}</p>
        <p data-id="date">{date}</p>
      </Text>
    </BiteItem>
  );
};
