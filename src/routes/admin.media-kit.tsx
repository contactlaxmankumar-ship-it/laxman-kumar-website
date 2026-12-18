import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/components/admin/AdminUI";
import { SettingsEditor } from "@/components/admin/SettingsEditor";

export const Route = createFileRoute("/admin/media-kit")({ component: () => (
  <AdminPage title="Media Kit" description="Upload or replace the Media Kit PDF. Visitors always download the latest version. Without a PDF, the Media Kit page offers a printable version.">
    <SettingsEditor settingKey="assets" title="Media Kit PDF" fields={[{ name: "media_kit_pdf_url", label: "Media Kit PDF", type: "pdf" }]} />
  </AdminPage>
) });