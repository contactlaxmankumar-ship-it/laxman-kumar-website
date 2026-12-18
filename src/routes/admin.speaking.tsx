import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/speaking")({ component: () => (
  <CrudManager table="speaking_topics" title="Speaking Topics" invalidate={["speaking_topics"]}
    columns={["title", "sort_order"]}
    fields={[
      { name: "title", label: "Topic", type: "text", required: true },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "description", label: "Description", type: "textarea" },
    ]} />
) });
