import { Badge } from "@/components/ui/badge";

export const AiBadge = ({ aiAssisted }: { aiAssisted: boolean }) => (
  <Badge variant="outline">
    {aiAssisted ? "Built with an AI agent" : "Written without AI"}
  </Badge>
);
