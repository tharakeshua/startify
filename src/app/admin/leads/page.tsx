import { env } from "@/lib/env";
import { listLeads } from "@/lib/leads-repository";

type AdminPageProps = {
  searchParams: Promise<{ token?: string }>;
};

export const metadata = {
  title: "Admin Leads | Startify",
};

export default async function AdminLeadsPage({ searchParams }: AdminPageProps) {
  const params = await searchParams;
  const configuredToken = env.ADMIN_READ_TOKEN;

  if (configuredToken && params.token !== configuredToken) {
    return (
      <main className="min-h-screen bg-brand-bg px-4 py-16 text-brand-text">
        <div className="mx-auto max-w-3xl rounded-xl border border-brand-border/60 bg-brand-surface p-8">
          <h1 className="text-2xl font-semibold">Unauthorized</h1>
          <p className="mt-3 text-brand-muted">
            Add the correct token in the URL query: <code>?token=...</code>.
          </p>
        </div>
      </main>
    );
  }

  const leads = await listLeads();

  return (
    <main className="min-h-screen bg-brand-bg px-4 py-16 text-brand-text">
      <div className="mx-auto max-w-6xl space-y-6">
        <h1 className="text-3xl font-semibold">Lead submissions</h1>
        <p className="text-sm text-brand-muted">Total records: {leads.length}</p>
        <div className="overflow-x-auto rounded-xl border border-brand-border/60">
          <table className="w-full min-w-[960px] border-collapse text-left text-sm">
            <thead className="bg-brand-surface text-brand-muted">
              <tr>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Budget</th>
                <th className="px-4 py-3">Timeline</th>
                <th className="px-4 py-3">Storage</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-t border-brand-border/60">
                  <td className="px-4 py-3">{new Date(lead.createdAt).toLocaleString()}</td>
                  <td className="px-4 py-3">{lead.name}</td>
                  <td className="px-4 py-3">{lead.email}</td>
                  <td className="px-4 py-3">{lead.projectType}</td>
                  <td className="px-4 py-3">{lead.budget ?? "-"}</td>
                  <td className="px-4 py-3">{lead.timeline ?? "-"}</td>
                  <td className="px-4 py-3">{lead.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
