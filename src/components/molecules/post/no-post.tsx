import { NotFound } from "@/components/molecules/picture/picture.styled";
import { Card, EmptyCard, Title } from "./post.styled";

export const NoPost = () => {
  return (
    <Card color="var(--color-gray)">
      <EmptyCard>
        <NotFound src="/not-found.png" alt="src not found" />
        <Title>No posts found</Title>
      </EmptyCard>
    </Card>
  );
};
