import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/testimonials")({ component: () => (
  <CrudManager table="testimonials" title="Testimonials" description="Only genuine testimonials, published with permission. The public section stays hidden until enabled in Settings." invalidate={["testimonials"]}
    columns={["author_name", "author_role", "is_published"]}
    fields={[
      { name: "author_name", label: "Name", type: "text", required: true },
      { name: "author_role", label: "Role / organisation", type: "text" },
      { name: "is_published", label: "Published (permission received)", type: "boolean" },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "content", label: "Testimonial", type: "textarea", required: true },
    ]} />
) });
