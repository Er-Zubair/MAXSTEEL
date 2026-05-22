import { useEffect, useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { quotesAPI, type Quote } from "../../api/client";
import { PageHeader, Table, StatusBadge, Modal, Button, LoadingSpinner } from "../../components/ui/index";
import { formatDateTime } from "../../lib/utils";

const STATUSES = ["all", "pending", "sent", "accepted", "rejected"];

export default function CMSQuotes() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [selected, setSelected] = useState<Quote | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const r = await quotesAPI.list(filterStatus !== "all" ? filterStatus : undefined);
    setQuotes(r.data);
    setLoading(false);
  }

  useEffect(() => { load(); }, [filterStatus]);

  async function handleStatus(id: string, status: string) {
    try {
      await quotesAPI.updateStatus(id, status);
      toast.success("Status updated");
      load();
    } catch { toast.error("Failed to update"); }
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await quotesAPI.delete(deleteId);
      toast.success("Quote deleted");
      setDeleteId(null);
      load();
    } catch { toast.error("Failed to delete"); }
  }

  return (
    <div>
      <PageHeader title="Quotes" subtitle={`${quotes.length} total`} />

      <div className="flex gap-2 mb-6 flex-wrap">
        {STATUSES.map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 text-[10px] font-mono uppercase tracking-widest transition-all ${filterStatus === s ? "bg-[#000101] text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-gray-400"}`}
          >{s}</button>
        ))}
      </div>

      {loading ? <LoadingSpinner /> : (
        <Table
          headers={["Company", "Contact", "Industry", "Items", "Estimate", "Status", "Date", "Actions"]}
          empty={quotes.length === 0}
        >
          {quotes.map(q => (
            <tr key={q.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-5 py-4 font-bold text-sm">{q.company}</td>
              <td className="px-5 py-4">
                <p className="text-sm">{q.name}</p>
                <p className="text-xs text-gray-400">{q.email}</p>
              </td>
              <td className="px-5 py-4">
                <span className="text-[10px] font-mono uppercase bg-gray-100 px-2 py-1">{q.industry}</span>
              </td>
              <td className="px-5 py-4 font-mono text-sm">{q.items.length} item{q.items.length !== 1 ? "s" : ""}</td>
              <td className="px-5 py-4 font-bold text-sm text-[#006875]">{q.totalEstimate || "—"}</td>
              <td className="px-5 py-4">
                <select
                  value={q.status}
                  onChange={e => handleStatus(q.id, e.target.value)}
                  className="border border-gray-200 text-[10px] font-mono uppercase px-2 py-1 outline-none"
                >
                  <option value="pending">Pending</option>
                  <option value="sent">Sent</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </td>
              <td className="px-5 py-4 text-xs text-gray-400 font-mono">{formatDateTime(q.createdAt)}</td>
              <td className="px-5 py-4">
                <div className="flex gap-2">
                  <button onClick={() => setSelected(q)} className="p-1.5 hover:text-[#006875] text-gray-400 transition-colors"><Eye size={15} /></button>
                  <button onClick={() => setDeleteId(q.id)} className="p-1.5 hover:text-red-500 text-gray-400 transition-colors"><Trash2 size={15} /></button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}

      {/* Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Quote Detail">
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Company</p><p className="font-bold">{selected.company}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Contact</p><p>{selected.name}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Email</p><p>{selected.email}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Phone</p><p>{selected.phone}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Industry</p><p>{selected.industry}</p></div>
              <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Estimate</p><p className="font-black text-[#006875]">{selected.totalEstimate}</p></div>
            </div>
            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase mb-2">Items Requested</p>
              <div className="space-y-2">
                {selected.items.map((item, i) => (
                  <div key={i} className="bg-gray-50 px-3 py-2 flex justify-between text-xs">
                    <span className="font-mono">{item.product?.name || item.productId}</span>
                    <span className="font-bold">Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
            {selected.notes && <div><p className="text-[10px] font-mono text-gray-400 uppercase mb-1">Notes</p><p className="bg-gray-50 p-3">{selected.notes}</p></div>}
            <div className="flex items-center justify-between pt-2">
              <StatusBadge status={selected.status} />
              <div className="flex gap-2">
                <select value={selected.status} onChange={e => handleStatus(selected.id, e.target.value)} className="border border-gray-200 text-xs px-3 py-2 outline-none">
                  <option value="pending">Pending</option>
                  <option value="sent">Sent</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
                <Button variant="secondary" onClick={() => setSelected(null)}>Close</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Quote">
        <p className="text-sm text-gray-600 mb-6">Delete this quote request permanently?</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
