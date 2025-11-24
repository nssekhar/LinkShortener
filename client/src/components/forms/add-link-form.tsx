import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLinkSchema, type InsertLink } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";

interface AddLinkFormProps {
  onSuccess: () => void;
  isPending: boolean;
  onSubmit: (data: InsertLink) => void;
}

export function AddLinkForm({ onSuccess, isPending, onSubmit }: AddLinkFormProps) {
  const [useCustomCode, setUseCustomCode] = useState(false);
  
  const form = useForm<InsertLink>({
    resolver: zodResolver(insertLinkSchema),
    defaultValues: {
      targetUrl: "",
      code: "",
    },
  });

  const handleSubmit = form.handleSubmit((data) => {
    const submitData = useCustomCode ? data : { targetUrl: data.targetUrl };
    onSubmit(submitData);
    
    // Reset form on successful submission
    if (!isPending) {
      setTimeout(() => {
        form.reset();
        setUseCustomCode(false);
        onSuccess();
      }, 500);
    }
  });

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Create Short Link</CardTitle>
        <CardDescription className="text-sm">
          Shorten a long URL and optionally create a custom code
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="targetUrl" className="text-sm font-medium">
              Target URL
            </Label>
            <Input
              id="targetUrl"
              type="text"
              placeholder="example.com or https://example.com/very/long/url"
              {...form.register("targetUrl")}
              data-testid="input-target-url"
              className="font-mono text-sm"
            />
            {form.formState.errors.targetUrl && (
              <p className="text-sm text-destructive" data-testid="error-target-url">
                {form.formState.errors.targetUrl.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="useCustomCode"
              checked={useCustomCode}
              onCheckedChange={(checked) => setUseCustomCode(checked as boolean)}
              data-testid="checkbox-custom-code"
            />
            <Label htmlFor="useCustomCode" className="text-sm font-medium cursor-pointer">
              Use custom short code
            </Label>
          </div>

          {useCustomCode && (
            <div className="space-y-2">
              <Label htmlFor="code" className="text-sm font-medium">
                Custom Code (6-8 alphanumeric characters)
              </Label>
              <Input
                id="code"
                placeholder="mylink"
                {...form.register("code")}
                data-testid="input-custom-code"
                className="font-mono text-sm"
                maxLength={8}
              />
              {form.formState.errors.code && (
                <p className="text-sm text-destructive" data-testid="error-custom-code">
                  {form.formState.errors.code.message}
                </p>
              )}
            </div>
          )}

          <Button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto"
            data-testid="button-create-link"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              "Create Short Link"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
