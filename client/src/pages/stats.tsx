import { useQuery, useMutation } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { type Link } from "@shared/schema";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Copy, ExternalLink, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow, format } from "date-fns";
import { queryClient, apiRequest } from "@/lib/queryClient";

export default function StatsPage() {
  const [, params] = useRoute("/code/:code");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const code = params?.code;

  const { data: link, isLoading } = useQuery<Link>({
    queryKey: ["/api/links", code],
    enabled: !!code,
  });

  const deleteLinkMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", `/api/links/${code}`, undefined);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Link deleted successfully",
      });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete link",
        variant: "destructive",
      });
    },
  });

  const copyToClipboard = () => {
    if (code) {
      const url = `${window.location.origin}/${code}`;
      navigator.clipboard.writeText(url);
      toast({
        title: "Copied to clipboard",
        description: `Short link copied: ${url}`,
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-64 w-full" />
        </main>
      </div>
    );
  }

  if (!link) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="mb-6"
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <h3 className="text-lg font-medium mb-2">Link not found</h3>
                <p className="text-sm text-muted-foreground">
                  The link you're looking for doesn't exist.
                </p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-4xl font-bold mb-2" data-testid="text-click-count">
                  {link.clicks}
                </CardTitle>
                <CardDescription className="text-base">Total Clicks</CardDescription>
              </div>
              <Badge variant="secondary" className="font-mono text-base px-4 py-2" data-testid="text-code">
                {link.code}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Target URL</p>
              <div className="flex items-center gap-2">
                <p className="font-mono text-sm break-all" data-testid="text-target-url">
                  {link.targetUrl}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => window.open(link.targetUrl, '_blank')}
                  title="Open URL"
                  data-testid="button-open-url"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Short Link</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono text-sm" data-testid="text-short-link">
                    {window.location.origin}/{link.code}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={copyToClipboard}
                    title="Copy to clipboard"
                    data-testid="button-copy"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Created</p>
                <p className="text-sm" data-testid="text-created">
                  {format(new Date(link.createdAt), "PPp")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Last Clicked</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold" data-testid="text-last-clicked">
                {link.lastClickedAt
                  ? formatDistanceToNow(new Date(link.lastClickedAt), { addSuffix: true })
                  : "Never"}
              </p>
              {link.lastClickedAt && (
                <p className="text-xs text-muted-foreground mt-1">
                  {format(new Date(link.lastClickedAt), "PPp")}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-medium">Total Clicks</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold" data-testid="text-total-clicks">
                {link.clicks}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Since {format(new Date(link.createdAt), "PP")}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium text-destructive">Danger Zone</CardTitle>
            <CardDescription>
              Permanently delete this link. This action cannot be undone.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              onClick={() => deleteLinkMutation.mutate()}
              disabled={deleteLinkMutation.isPending}
              data-testid="button-delete-link"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Link
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
