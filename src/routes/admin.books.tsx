import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/books")({ component: () => (
  <CrudManager table="books" title="Books" description="Book details, cover, and separate paperback / ebook purchase links." invalidate={["books"]}
    columns={["title", "author", "is_featured", "sort_order"]}
    fields={[
      { name: "title", label: "Title", type: "text", required: true },
      { name: "subtitle", label: "Subtitle", type: "text" },
      { name: "author", label: "Author", type: "text", required: true },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "paperback_url", label: "Paperback link", type: "url" },
      { name: "ebook_url", label: "Ebook link", type: "url" },
      { name: "is_featured", label: "Featured on homepage", type: "boolean" },
      { name: "cover_url", label: "Cover image", type: "image", hint: "Leave empty to use the original 21 Ke Baad Kya? cover." },
      { name: "short_intro", label: "Short introduction", type: "textarea" },
      { name: "description", label: "Description", type: "textarea" },
    ]} />
) });
