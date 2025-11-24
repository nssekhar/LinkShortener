import { useState } from "react";
import { type Link } from "@shared/schema";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Copy, Trash2, ExternalLink, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

interface LinksTableProps {
  links: Link[];
  onDelete: (code: string) => void;
  isDeleting: boolean;
}

export function LinksTable({ links, onDelete, isDeleting }: LinksTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const filteredLinks = links.filter(
    (link) =>
      link.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      link.targetUrl.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = (code: string) => {
    const url = `${window.location.origin}/${code}`;
    navigator.clipboard.writeText(url);
    toast({
      title: "Copied to clipboard",
      description: `Short link copied: ${url}`,
    });
  };

  const truncateUrl = (url: string, maxLength: number = 50) => {
    if (url.length <= maxLength) return url;
    return url.substring(0, maxLength) + "...";
  };

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
          <ExternalLink className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium mb-2">No links yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Create your first short link to get started. Your links will appear here with click statistics.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search by code or URL..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-links"
        />
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[140px]">Short Code</TableHead>
              <TableHead>Target URL</TableHead>
              <TableHead className="w-[100px] text-right">Clicks</TableHead>
              <TableHead className="w-[160px]">Last Clicked</TableHead>
              <TableHead className="w-[140px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLinks.map((link) => (
              <TableRow key={link.id} className="hover-elevate" data-testid={`row-link-${link.code}`}>
                <TableCell className="font-mono font-medium" data-testid={`text-code-${link.code}`}>
                  {link.code}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm truncate max-w-md" title={link.targetUrl} data-testid={`text-url-${link.code}`}>
                      {truncateUrl(link.targetUrl)}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary" className="font-mono" data-testid={`text-clicks-${link.code}`}>
                    {link.clicks}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground" data-testid={`text-last-clicked-${link.code}`}>
                  {link.lastClickedAt
                    ? formatDistanceToNow(new Date(link.lastClickedAt), { addSuffix: true })
                    : "Never"}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(link.code)}
                      title="Copy short link"
                      data-testid={`button-copy-${link.code}`}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => window.open(`/code/${link.code}`, '_blank')}
                      title="View stats"
                      data-testid={`button-stats-${link.code}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(link.code)}
                      disabled={isDeleting}
                      title="Delete link"
                      data-testid={`button-delete-${link.code}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredLinks.length === 0 && searchQuery && (
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">
            No links found matching "{searchQuery}"
          </p>
        </div>
      )}
    </div>
  );
}
