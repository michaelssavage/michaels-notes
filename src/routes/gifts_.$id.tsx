import { deleteGift, getGift, updateGift } from "@/api/d1/gifts.api";
import { Anchor } from "@/components/molecules/anchor";
import GiftForm, { defaultGift } from "@/components/molecules/forms/gift-form";
import { Loading } from "@/components/molecules/loading";
import { useAppForm } from "@/context/form-provider";
import { Header, Page, Panel } from "@/styles/routes/blog.styled";
import { PageSection } from "@/styles/routes/guide.styled";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "react-hot-toast";

export const Route = createFileRoute("/gifts_/$id")({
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
        queryKey: ["gift", params.id],
        queryFn: () => getGift({ data: { id: params.id } }),
      })
      .catch(() => undefined);
  },
});

function RouteComponent() {
  const { id } = Route.useParams();
  const fetchGift = useServerFn(getGift);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const giftQuery = useQuery({
    queryKey: ["gift", id],
    queryFn: () => fetchGift({ data: { id } }),
  });
  const gift = giftQuery.data;

  const form = useAppForm({
    defaultValues: { ...defaultGift, ...gift },
    onSubmit: async ({ value }) => {
      const { id: _, ...updates } = value;
      try {
        await updateGift({ data: { id, updates } });
        toast.success("Gift updated");
        queryClient.invalidateQueries({ queryKey: ["gift", id] });
        await queryClient.invalidateQueries({ queryKey: ["gifts"] });
        navigate({ to: "/gifts" });
      } catch {
        toast.error("Failed to update gift");
      }
    },
  });

  const deletion = useMutation({
    mutationFn: () => deleteGift({ data: { id } }),
    onSuccess: async () => {
      toast.success("Gift deleted");
      queryClient.removeQueries({ queryKey: ["gift", id] });
      await queryClient.invalidateQueries({ queryKey: ["gifts"] });
      navigate({ to: "/gifts" });
    },
    onError: () => toast.error("Failed to delete gift"),
  });

  const handleDelete = () => {
    if (deletion.isPending) return;
    if (!window.confirm(`Delete "${gift?.name}"?`)) return;
    deletion.mutate();
  };

  if (giftQuery.status === "pending") {
    return (
      <Page>
        <Panel>
          <Loading />
        </Panel>
      </Page>
    );
  }

  if (giftQuery.status === "error") {
    return (
      <Page>
        <Panel>
          <p role="alert">Could not load this gift. Please try again.</p>
        </Panel>
      </Page>
    );
  }

  if (!gift) {
    return (
      <Page>
        <Panel>
          <div>Gift not found</div>
        </Panel>
      </Page>
    );
  }

  return (
    <Page>
      <Panel>
        <Header>Edit: {gift.name}</Header>
        <Anchor link="/gifts/new" text="Create New" variant="button" />

        <PageSection>
          <GiftForm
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
