import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, XCircle, Activity } from "lucide-react";

interface HealthStatus {
  ok: boolean;
  version: string;
  uptime?: number;
  timestamp?: string;
}

export default function HealthPage() {
  const { data: health, isLoading } = useQuery<HealthStatus>({
    queryKey: ["/healthz"],
    refetchInterval: 5000,
  });

  const formatUptime = (seconds?: number) => {
    if (!seconds) return "N/A";
    
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    
    return parts.join(" ") || "< 1m";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-2">System Health</h1>
          <p className="text-sm text-muted-foreground">
            Monitor the status and performance of the application
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        ) : (
          <>
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-medium">System Status</CardTitle>
                    <CardDescription>Current operational status</CardDescription>
                  </div>
                  {health?.ok ? (
                    <CheckCircle2 className="h-8 w-8 text-green-500" data-testid="icon-status-ok" />
                  ) : (
                    <XCircle className="h-8 w-8 text-destructive" data-testid="icon-status-error" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={health?.ok ? "default" : "destructive"}
                    className="text-sm px-3 py-1"
                    data-testid="badge-status"
                  >
                    {health?.ok ? "Operational" : "Degraded"}
                  </Badge>
                  {health?.timestamp && (
                    <span className="text-xs text-muted-foreground">
                      Last checked: {new Date(health.timestamp).toLocaleTimeString()}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Uptime
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-semibold" data-testid="text-uptime">
                    {formatUptime(health?.uptime)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Server running time
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium">Version</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-semibold font-mono" data-testid="text-version">
                    {health?.version || "1.0.0"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Application version
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium">Status Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-semibold font-mono" data-testid="text-status-code">
                    200
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    HTTP response status
                  </p>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
