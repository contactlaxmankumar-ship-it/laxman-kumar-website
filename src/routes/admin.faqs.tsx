import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/faqs")({ component: () => (
  <CrudManager table="faqs" title="FAQs" description="General FAQs show on the homepage; community FAQs also show on the Community page." invalidate={["faqs"]}
    columns={["question", "section", "sort_order"]}
    fields={[
      { name: "question", label: "Question", type: "text", required: true },
      { name: "section", label: "Section", type: "select", options: ["general", "community"] },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "answer", label: "Answer", type: "textarea", required: true },
    ]} />
) });
