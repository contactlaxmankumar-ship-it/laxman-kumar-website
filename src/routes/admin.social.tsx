import { createFileRoute } from "@tanstack/react-router";
import { CrudManager } from "@/components/admin/CrudManager";

export const Route = createFileRoute("/admin/social")({ component: () => (
  <CrudManager table="social_posts" title="Social Feed" description="Add your latest Instagram posts/reels and YouTube videos. They appear on the homepage." invalidate={["social_posts"]}
    columns={["platform", "title", "sort_order"]}
    fields={[
      { name: "platform", label: "Platform", type: "select", options: ["Instagram", "YouTube", "LinkedIn", "Facebook"] },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "post_url", label: "Post link", type: "url", required: true },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "thumbnail_url", label: "Thumbnail", type: "image" },
      { name: "caption", label: "Caption", type: "textarea" },
    ]} />
) });
