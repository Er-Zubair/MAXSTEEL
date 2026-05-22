import { useEffect, useState } from "react";
import { Trash2, Eye, Search } from "lucide-react";
import toast from "react-hot-toast";
import { inquiriesAPI, type Inquiry } from "../../api/client";
import { PageHeader, Table, StatusBadge, Modal, Button, LoadingSpinner } from "../../components/ui/index";
import { formatDateTime } from "../../lib/utils";

const STATUSES = ["all", "new", "in-progress", "resolved"];

export default function CMSInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const r = await inquiriesAPI.list(filterStatus !== "all" ? filterStatus : undefined);
    setInquiries(r.data);
    setLoading(false);
  }

  useEffect(() => { load(); }, [filterStatus]);

  async function handleStatus(id: string, status: string) {
    try {
      await inquiriesAPI.updateStatus(id, status);
      toast.success("Status updated");
      load();
      if (selected?.id === id) setSelected(prev => prev ? { ...prev, status: status as Inquiry["status"] } : null);
    } catch { toast.error("Failed to update status"); }
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await inquiriesAPI.delete(deleteId);
      toast.success("Inquiry deleted");
      setDeleteId(null);
      load();
    } catch { toast.error("Failed to delete"); }
  }

  const filtered = inquiries.filter(i =>
    !search || i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.email.toLowerCase().includes(search.toLowerCase()) ||
    (i.company || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Inquiries" subtitle={`${inquiries.length} total`} />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, company..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 text-sm outline-none focus:border-[#00e3fd]" />
        </div>
        <div className="flex gap-2">
          {STATUSES.map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-4 py-2 text-[10px] font-mono uppercase tracking-widest transition-all ${filterStatus === s ? "bg-[#000101] text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-gray-400"}`}
            >{s.replace("-", " ")}</button>
          ))}
        </div>
      </div>

      {loading ? <LoadingSpinner /> : (
        <Table
          headers={["From", "Company", "Industry", "Status", "Date", "Actions"]}
          empty={filtered.length === 0}
        >
          {filtered.map(i => (
            <tr key={i.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-5 py-4">
                <p className="font-bold text-sm">{i.name}</p>
                <p className="text-xs text-gray-400">{i.email}</p>
              </td>
              <td className="px-5 py-4 text-sm text-gray-600">{i.company || "—"}</td>
              <td className="px-5 py-4">
                {i.industry && <span className="text-[10px] font-mono uppercase bg-gray-100 px-2 py-1">{i.industry}</span>}
              </td>
              <td className="px-5 py-4">
                <select
                  value={i.status}
                  onChange={e => handleStatus(i.id, e.target.value)}
                  className="border border-gray-200 text-[10px] font-mono uppercase px-2 py-1 outline-none"
                >
                  <option value="new">New</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </td>
              <td className="px-5 py-4 text-xs text-gray-400 font-mono">{formatDateTime(i.createdAt)}</td>
              <td className="px-5 py-4">
                <div className="flex gap-2">
                  <button onClick={() => setSelected(i)} className="p-1.5 hover:text-[#006875] text-gray-400 transition-colors"><Eye size={15} /></button>
                  <button onClick={() => setDeleteId(i.id)} className="p-1.5 hover:text-red-500 text-gray-400 transition-colors"><Trash2 size={15} /></button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}

      {/* Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Inquiry Detail">
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Name</p><p className="font-bold">{selected.name}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Email</p><p>{selected.email}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Phone</p><p>{selected.phone || "—"}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Company</p><p>{selected.company || "—"}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Industry</p><p>{selected.industry || "—"}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Status</p><StatusBadge status={selected.status} /></div>
            </div>
            <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Message</p><p className="bg-gray-50 p-3 leading-relaxed">{selected.message}</p></div>
            <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Received</p><p>{formatDateTime(selected.createdAt)}</p></div>
            <div className="flex justify-end gap-2 pt-2">
              <select value={selected.status} onChange={e => handleStatus(selected.id, e.target.value)} className="border border-gray-200 text-xs px-3 py-2 outline-none">
                <option value="new">New</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <Button variant="secondary" onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Inquiry">
        <p className="text-sm text-gray-600 mb-6">Delete this inquiry permanently?</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
