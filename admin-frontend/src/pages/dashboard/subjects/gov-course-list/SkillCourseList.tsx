import { mediaUrl } from "@/helper/global.helper";
import ConfirmModal from "@/ui/admin/ConfirmModal";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { EmptyState, TableSkeleton } from "@/ui/admin/States";
import { useDisclosure } from "@heroui/react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import "../../list-pages.css";
import useGovList from "../hooks/useGovList";

export default function SkillCourseList() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const { GovListData, loading, deleteGovItem, setdeleteId } = useGovList();

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = GovListData || [];
    return s ? list.filter(c => (c?.SkillName || "").toLowerCase().includes(s)) : list;
  }, [GovListData, q]);

  const newBtn = <button type="button" className="ppa-btn ppa-btn-primary" onClick={() => navigate("/skill-course/create-course?type=create")}><Icon name="plus" size={16} />New skill course</button>;

  return (
    <>
      <PageHeader title="Skill courses" sub="Trade courses with an e-book, video lectures and a final assessment." actions={newBtn} />
      <div className="ppa-card">
        <div className="ppa-toolbar">
          <label className="ppa-search">
            <Icon name="search" size={16} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search skill course…" aria-label="Search skill courses" />
          </label>
        </div>
        {loading ? <TableSkeleton /> : rows.length === 0 ? (
          <EmptyState icon="tool" title={q ? "No course matches" : "No skill courses yet"} sub={q ? "Try another search." : "Add a trade course like Welding or Tailoring."} action={!q && newBtn} />
        ) : (
          <div className="ppa-table-wrap">
            <table className="ppa-table">
              <thead>
                <tr>
                  <th className="num">#</th>
                  <th>Course</th>
                  <th className="c">E-Book</th>
                  <th className="c">Lectures</th>
                  <th className="c">Questions</th>
                  <th>Ready?</th>
                  <th className="r">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item, idx) => {
                  const lec = item?.lectures?.length || 0;
                  const qs = item?.assessment?.length || 0;
                  const ready = Boolean(item?.ebook) && lec > 0 && qs > 0;
                  return (
                    <tr key={item?._id || idx}>
                      <td className="num">{idx + 1}</td>
                      <td className="ppa-td-main" data-label="Course">
                        <div className="gcl-course">
                          {item?.SkillcourseImages ? <img src={mediaUrl(item.SkillcourseImages)} alt="" className="gcl-thumb" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} /> : <span className="gcl-thumb gcl-thumb-ph"><Icon name="tool" size={16} /></span>}
                          <div className="ppa-cell-title">{item?.SkillName || "Untitled course"}</div>
                        </div>
                      </td>
                      <td className="c" data-label="E-Book">{item?.ebook ? <span className="ppa-dot-yes"><Icon name="check" size={13} /></span> : <span className="ppa-dot-no"><Icon name="x" size={12} /></span>}</td>
                      <td className="c" data-label="Lectures">{lec ? <span className="gcl-count">{lec}</span> : <span className="ppa-dot-no"><Icon name="x" size={12} /></span>}</td>
                      <td className="c" data-label="Questions">{qs ? <span className="gcl-count">{qs}</span> : <span className="ppa-dot-no"><Icon name="x" size={12} /></span>}</td>
                      <td data-label="Ready?">{ready ? <span className="ppa-badge ppa-badge-green">Complete</span> : <span className="ppa-badge ppa-badge-amber">Incomplete</span>}</td>
                      <td className="r ppa-td-actions">
                        <div className="ppa-actions">
                          <button type="button" className="ppa-icon-btn" title="Edit" onClick={() => navigate(`/skill-course/${item?._id}`)}><Icon name="edit" size={17} /></button>
                          <button type="button" className="ppa-icon-btn danger" title="Delete" onClick={() => { setdeleteId(item?._id); onOpen(); }}><Icon name="trash" size={17} /></button>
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
      <ConfirmModal isOpen={isOpen} onOpenChange={onOpenChange} title="Delete this skill course?"
        message="It will be removed from every bundle it is part of. Students lose access to its lectures and certificate." onConfirm={deleteGovItem} onClose={() => setdeleteId("")} />
    </>
  );
}
