import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/projects")({ component: () => (
  <CrudManager table="projects" title="Projects & Ventures" description="Shown on My Work. Only add real projects." invalidate={["projects"]}
    columns={["title", "category", "status", "sort_order"]}
    fields={[
      { name: "title", label: "Title", type: "text", required: true },
      { name: "category", label: "Category", type: "text" },
      { name: "status", label: "Status", type: "select", options: ["Active", "Upcoming", "In Development", "Completed"] },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "external_url", label: "Link", type: "url" },
      { name: "image_url", label: "Image", type: "image" },
    ]} />
) });
