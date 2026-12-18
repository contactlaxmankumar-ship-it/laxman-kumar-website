import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/components/admin/AdminUI";
import { SettingsEditor } from "@/components/admin/SettingsEditor";

export const Route = createFileRoute("/admin/pages")({ component: () => (
  <AdminPage title="Page Content" description="Edit homepage text and the photographs used across the site.">
    <SettingsEditor settingKey="homepage" title="Homepage" fields={[
      { name: "hero_eyebrow", label: "Hero eyebrow", type: "text" },
      { name: "hero_title", label: "Hero heading", type: "text" },
      { name: "hero_tagline", label: "Tagline", type: "text" },
      { name: "intro_heading", label: "Introduction heading", type: "text" },
      { name: "hero_intro", label: "Hero introduction", type: "textarea" },
      { name: "intro_body", label: "Introduction text", type: "textarea" },
    ]} />
    <SettingsEditor settingKey="assets" title="Photographs & logo" fields={[
      { name: "hero_portrait_url", label: "Homepage portrait", type: "image" },
      { name: "about_portrait_url", label: "About page portrait", type: "image" },
      { name: "insight_room_logo_url", label: "The Insight Room Writes logo", type: "image" },
    ]} />
  </AdminPage>
) });