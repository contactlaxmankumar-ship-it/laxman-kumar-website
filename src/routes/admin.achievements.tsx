import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/achievements")({ component: () => (
  <CrudManager table="achievements" title="Achievements & Milestones" description="Only verified achievements." invalidate={["achievements"]}
    columns={["title", "year_label", "sort_order"]}
    fields={[
      { name: "title", label: "Title", type: "text", required: true },
      { name: "subtitle", label: "Detail", type: "text" },
      { name: "year_label", label: "Date / label", type: "text" },
      { name: "sort_order", label: "Display order", type: "number" },
    ]} />
) });
