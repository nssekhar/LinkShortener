import { useQuery, useMutation } from "@tanstack/react-query";
import { type Link, type InsertLink } from "@shared/schema";
import { Header } from "@/components/layout/header";
import { AddLinkForm } from "@/components/forms/add-link-form";
import { LinksTable } from "@/components/tables/links-table";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

export default function Dashboard() {
  const { toast } = useToast();

  const { data: links, isLoading } = useQuery<Link[]>({
    queryKey: ["/api/links"],
  });

  const createLinkMutation = useMutation({
    mutationFn: async (data: InsertLink) => {
      const res = await apiRequest("POST", "/api/links", data);
      return res.json();
    },
    onSuccess: (data: Link) => {
      queryClient.invalidateQueries({ queryKey: ["/api/links"] });
      toast({
        title: "Success",
        description: `Short link created: ${window.location.origin}/${data.code}`,
      });
    },
    onError: (error: any) => {
      const message = error.message || "Failed to create link";
      toast({
        title: "Error",
        description: message.includes("409") 
          ? "This code is already taken. Please choose a different one."
          : message,
        variant: "destructive",
      });
    },
  });

  const deleteLinkMutation = useMutation({
    mutationFn: async (code: string) => {
      return apiRequest("DELETE", `/api/links/${code}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/links"] });
      toast({
        title: "Success",
        description: "Link deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete link",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Create and manage your short links
          </p>
        </div>

        <AddLinkForm
          onSuccess={() => {}}
          isPending={createLinkMutation.isPending}
          onSubmit={(data) => createLinkMutation.mutate(data)}
        />

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : (
          <LinksTable
            links={links || []}
            onDelete={(code) => deleteLinkMutation.mutate(code)}
            isDeleting={deleteLinkMutation.isPending}
          />
        )}
      </main>
    </div>
  );
}
