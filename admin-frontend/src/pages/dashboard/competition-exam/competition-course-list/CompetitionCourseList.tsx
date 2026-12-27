import ConfirmModal from "@/ui/admin/ConfirmModal";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { EmptyState, TableSkeleton } from "@/ui/admin/States";
import { useDisclosure } from "@heroui/react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import "../../list-pages.css";
import useGovList from "../hooks/useGovList";

/** "08-11-2026" + "00:50:00" -> Date (local) */
function toDate(d?: string, t?: string) {
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(d || "");
  if (!m) return null;
  const [hh = "0", mm = "0"] = (t || "").split(":");
  return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(hh), Number(mm));
}

export default function CompetitionCourseList() {
  const del = useDisclosure();
  const pause = useDisclosure();
  const [pauseTargetId, setPauseTargetId] = useState("");
  const [busyId, setBusyId] = useState("");
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const { GovListData, loading, deleteGovItem, setdeleteId, toggleStatus } = useGovList();

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = GovListData || [];
    return s ? list.filter(c => (c?.examName || "").toLowerCase().includes(s)) : list;
  }, [GovListData, q]);

  async function runToggle(id: string) {
    setBusyId(id);
    try { await toggleStatus(id); } finally { setBusyId(""); }
  }

  const newBtn = <button type="button" className="ad-btn ad-btn-primary" onClick={() => navigate("/competition-exam/create-course")}><Icon name="plus" size={16} />New competition</button>;

  return (
    <>
      <PageHeader title="Competitions" sub="Scheduled live tests. Start or pause an exam and see its report." actions={newBtn} />

      <div className="ad-card">
        <div className="ad-toolbar">
          <label className="ad-search">
            <Icon name="search" size={16} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search exam name…" aria-label="Search competitions" />
          </label>
        </div>

        {loading ? <TableSkeleton /> : rows.length === 0 ? (
          <EmptyState icon="trophy" title={q ? "No exam matches" : "No competitions yet"} sub={q ? "Try another search." : "Schedule the first live test."} action={!q && newBtn} />
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th className="num">#</th>
                  <th>Exam</th>
                  <th>Schedule</th>
                  <th className="c">Questions</th>
                  <th className="c">Fee</th>
                  <th>Status</th>
                  <th className="r">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item, idx) => {
                  const when = toDate(item?.scheduleDate, item?.scheduleTime);
                  const upcoming = when ? when.getTime() > Date.now() : false;
                  const qs = (item?.testSeries || []).reduce((a, t) => a + (t?.topicQuestions?.length || 0), 0);
                  const live = item?.status === "Active";
                  return (
                    <tr key={item?._id || idx}>
                      <td className="num">{idx + 1}</td>
                      <td className="ad-td-main" data-label="Exam">
                        <div className="ad-cell-title">{item?.examName || "Untitled exam"}</div>
                        {upcoming && <div className="ad-cell-sub">Upcoming</div>}
                      </td>
                      <td data-label="Schedule">
                        {when ? (
                          <div>
                            <div className="gcl-date">{when.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</div>
                            <div className="ad-cell-sub">{when.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</div>
                          </div>
                        ) : (item?.scheduleDate || "—")}
                      </td>
                      <td className="c" data-label="Questions">{qs > 0 ? <span className="gcl-count">{qs}</span> : <span className="ad-badge ad-badge-amber ad-badge-plain">None</span>}</td>
                      <td className="c" data-label="Fee">{Number(item?.examPrice) > 0 ? `₹${item.examPrice}` : <span className="ad-badge ad-badge-plain ad-badge-green">Free</span>}</td>
                      <td data-label="Status">
                        <button type="button" className={`gcl-pill-btn ${live ? "live" : "paused"}`} disabled={busyId === item?._id}
                          onClick={() => { if (live) { setPauseTargetId(item._id); pause.onOpen(); } else { runToggle(item._id); } }}
                          title={live ? "Pause this exam" : "Start this exam"}>
                          <Icon name={live ? "pause" : "play"} size={12} />{busyId === item?._id ? "Saving…" : live ? "Live" : "Paused"}
                        </button>
                      </td>
                      <td className="r ad-td-actions">
                        <div className="ad-actions">
                          <button type="button" className="ad-btn ad-btn-ghost ad-btn-sm" onClick={() => navigate(`/competition-exam/report/${item?._id}`)}><Icon name="chart" size={14} />Report</button>
                          <button type="button" className="ad-icon-btn" title="Edit" onClick={() => navigate(`/competition-exam/${item?._id}`)}><Icon name="edit" size={17} /></button>
                          <button type="button" className="ad-icon-btn danger" title="Delete" onClick={() => { setdeleteId(item?._id); del.onOpen(); }}><Icon name="trash" size={17} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal isOpen={del.isOpen} onOpenChange={del.onOpenChange} title="Delete this competition?"
        message="The exam and its questions will be removed. Students who registered will no longer see it." onConfirm={deleteGovItem} onClose={() => setdeleteId("")} />
      <ConfirmModal isOpen={pause.isOpen} onOpenChange={pause.onOpenChange} title="Pause this exam?" confirmText="Yes, pause"
        message={<>Students who are taking the test right now will have it <b>submitted automatically</b> and will see an “Exam paused” message.</>}
        onConfirm={() => runToggle(pauseTargetId)} />
    </>
  );
}
