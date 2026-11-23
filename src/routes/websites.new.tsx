import { createWebsite } from "@/api/d1/websites.api";
import WebsiteForm, {
  defaultWebsite,
} from "@/components/molecules/forms/website-form";
import { useAppForm } from "@/context/form-provider";
import { Header, Page, Panel } from "@/styles/routes/blog.styled";
import { PageSection } from "@/styles/routes/guide.styled";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast";

export const Route = createFileRoute("/websites/new")({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.isAdmin) {
      throw redirect({ to: "/login" });
    }
  },
});

function RouteComponent() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const form = useAppForm({
    defaultValues: defaultWebsite,
    onSubmit: async ({ value }) => {
      try {
        await createWebsite({ data: value });
        toast.success("Website created");
        await queryClient.invalidateQueries({ queryKey: ["websites"] });
        navigate({ to: "/gifts" });
      } catch {
        toast.error("Failed to create website");
      }
    },
  });

  return (
    <Page>
      <Panel>
        <Header>New Website</Header>
        <PageSection>
          <WebsiteForm form={form} />
        </PageSection>
      </Panel>
    </Page>
  );
}
