import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/resources")({ component: () => (
  <CrudManager table="community_resources" title="Community Resources" description="Free PDFs, guides, workbooks, exercises and challenges." bucket="resources" invalidate={["community_resources"]}
    columns={["title", "category", "published", "sort_order"]}
    fields={[
      { name: "title", label: "Title", type: "text", required: true },
      { name: "category", label: "Category", type: "select", options: ["Free PDFs", "Guides & Workbooks", "Career Guidance", "Personal Growth Exercises", "Challenges", "Exclusive Articles & Updates"] },
      { name: "published", label: "Published", type: "boolean" },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "file_url", label: "File (PDF or image)", type: "file" },
      { name: "external_url", label: "Or external link", type: "url" },
      { name: "description", label: "Description", type: "textarea" },
    ]} />
) });
