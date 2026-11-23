import {
  deleteWebsite,
  getWebsite,
  updateWebsite,
} from "@/api/d1/websites.api";
import { Anchor } from "@/components/molecules/anchor";
import WebsiteForm, {
  defaultWebsite,
} from "@/components/molecules/forms/website-form";
import { Loading } from "@/components/molecules/loading";
import { useAppForm } from "@/context/form-provider";
import { Header, Page, Panel } from "@/styles/routes/blog.styled";
import { PageSection } from "@/styles/routes/guide.styled";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "react-hot-toast";

export const Route = createFileRoute("/websites/$id")({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.isAdmin) {
      throw redirect({ to: "/login" });
    }
  },
  // same query key as the component so useQuery reads from the cache
  loader: async ({ context, params }) => {
    await context.queryClient
      .ensureQueryData({
        queryKey: ["website", params.id],
        queryFn: () => getWebsite({ data: { id: params.id } }),
      })
      .catch(() => undefined);
  },
});

function RouteComponent() {
  const { id } = Route.useParams();
  const fetchWebsite = useServerFn(getWebsite);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const websiteQuery = useQuery({
    queryKey: ["website", id],
    queryFn: () => fetchWebsite({ data: { id } }),
  });
  const website = websiteQuery.data;

  const form = useAppForm({
    defaultValues: { ...defaultWebsite, ...website },
    onSubmit: async ({ value }) => {
      const { id: _, ...updates } = value;
      try {
        await updateWebsite({ data: { id, updates } });
        toast.success("Website updated");
        queryClient.invalidateQueries({ queryKey: ["website", id] });
        await queryClient.invalidateQueries({ queryKey: ["websites"] });
        navigate({ to: "/gifts" });
      } catch {
        toast.error("Failed to update website");
      }
    },
  });

  const deletion = useMutation({
    mutationFn: () => deleteWebsite({ data: { id } }),
    onSuccess: async () => {
      toast.success("Website deleted");
      queryClient.removeQueries({ queryKey: ["website", id] });
      await queryClient.invalidateQueries({ queryKey: ["websites"] });
      navigate({ to: "/gifts" });
    },
    onError: () => toast.error("Failed to delete website"),
  });

  const handleDelete = () => {
    if (deletion.isPending) return;
    if (!window.confirm(`Delete "${website?.name}"?`)) return;
    deletion.mutate();
  };

  if (websiteQuery.status === "pending") {
    return (
      <Page>
        <Panel>
          <Loading />
        </Panel>
      </Page>
    );
  }

  if (websiteQuery.status === "error") {
    return (
      <Page>
        <Panel>
          <p role="alert">Could not load this website. Please try again.</p>
        </Panel>
      </Page>
    );
  }

  if (!website) {
    return (
      <Page>
        <Panel>
          <div>Website not found</div>
        </Panel>
      </Page>
    );
  }

  return (
    <Page>
      <Panel>
        <Header>Edit: {website.name}</Header>
        <Anchor link="/websites/new" text="Create New" variant="button" />

        <PageSection>
          <WebsiteForm
            form={form}
            isEditing
            onDelete={handleDelete}
            isDeleting={deletion.isPending}
          />
        </PageSection>
      </Panel>
    </Page>
  );
}
