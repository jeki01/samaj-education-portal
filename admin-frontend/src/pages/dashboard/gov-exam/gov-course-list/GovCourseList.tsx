import type { ErrResp } from "@/config/axios-instance";
import { checkAuthUserHelper, mediaUrl } from "@/helper/global.helper";
import { handleSetCourseStatus } from "@/services/gov-exam.service";
import ConfirmModal from "@/ui/admin/ConfirmModal";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { EmptyState, TableSkeleton } from "@/ui/admin/States";
import InputSelect from "@/ui/select-input/InputSelect";
import { useDisclosure } from "@heroui/react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import "../../list-pages.css";
import UseCreateCourse from "../hooks/useCreateCourse";
import useGovList from "../hooks/useGovList";

type Named = { _id?: string; name?: string } | string | undefined;
const nameOf = (v: Named) => (v && typeof v === "object" ? v.name || "" : "");
const count = (v: unknown) => (Array.isArray(v) ? v.length : v ? 1 : 0);

export default function GovCourseList() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [busyId, setBusyId] = useState("");

  const { GovListData, loading, deleteGovItem, setdeleteId, createCourseForm, getGovList } = useGovList();
  const { CategoryList, SubCategoryList, handleStateList, SubjectList, getSubjectList } = UseCreateCourse();
  const f = createCourseForm.values;

  useEffect(() => {
    if (f.category) handleStateList(f.category);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.category]);
  useEffect(() => {
    if (f.subcategory) getSubjectList(f.category, f.subcategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.subcategory, f.category]);

  const hasFilter = Boolean(f.category || f.subcategory || f.subsubcategory || f.categoryType);
  const clearFilters = () => {
    ["category", "subcategory", "subsubcategory", "categoryType"].forEach(k => createCourseForm.setFieldValue(k, ""));
    getGovList();
  };

  const rows = useMemo(() => {
    const list = GovListData || [];
    const s = q.trim().toLowerCase();
    return s ? list.filter(c => (c?.courseName || "").toLowerCase().includes(s)) : list;
  }, [GovListData, q]);

  async function toggleStatus(id: string, status: string) {
    setBusyId(id);
    try {
      const next = status === "Active" ? "Inactive" : "Active";
      await handleSetCourseStatus(id, next);
      toast.success(next === "Active" ? "Course published" : "Course moved to draft");
      await getGovList();
    } catch (e) {
      const err = e as ErrResp;
      toast.error(err?.response?.data?.message || "Could not change status");
      checkAuthUserHelper(err);
    } finally {
      setBusyId("");
    }
  }

  return (
    <>
      <PageHeader
        title="Courses"
        sub="Exam and school courses with e-books, notes, videos and test series."
        actions={<button type="button" className="ad-btn ad-btn-primary" onClick={() => navigate("/gov-exam/create-course")}><Icon name="plus" size={16} />New course</button>}
      />

      <div className="ad-card">
        <div className="ad-toolbar">
          <label className="ad-search">
            <Icon name="search" size={16} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search course name…" aria-label="Search courses" />
          </label>
        </div>
        <div className="ad-toolbar gcl-filters">
          <InputSelect compact base="w-full !max-w-full" items={CategoryList} placeholder="Category" id="category" setFieldValue={createCourseForm.setFieldValue} className="w-full" defaultSelectedKey={f.category} />
          <InputSelect compact base="w-full !max-w-full" items={SubCategoryList} placeholder="Sub category" id="subcategory" setFieldValue={createCourseForm.setFieldValue} className="w-full" defaultSelectedKey={f.subcategory} />
          <InputSelect compact base="w-full !max-w-full" items={SubjectList} placeholder="Subject" id="subsubcategory" setFieldValue={createCourseForm.setFieldValue} className="w-full" defaultSelectedKey={f.subsubcategory} />
          <InputSelect compact base="w-full !max-w-full" items={categoryTypeList} placeholder="Type" id="categoryType" setFieldValue={createCourseForm.setFieldValue} className="w-full" defaultSelectedKey={f.categoryType} />
          <div className="gcl-filter-btns">
            <button type="button" className="ad-btn ad-btn-ghost" onClick={() => createCourseForm.submitForm()} disabled={!hasFilter}>Apply</button>
            {hasFilter && <button type="button" className="ad-btn ad-btn-outline" onClick={clearFilters}>Clear</button>}
          </div>
        </div>

        {loading ? <TableSkeleton /> : rows.length === 0 ? (
          <EmptyState icon="book" title={q || hasFilter ? "No course matches" : "No courses yet"}
            sub={q || hasFilter ? "Try another search or clear the filters." : "Create the first course for students."}
            action={!q && !hasFilter && <button type="button" className="ad-btn ad-btn-primary" onClick={() => navigate("/gov-exam/create-course")}><Icon name="plus" size={16} />New course</button>} />
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th className="num">#</th>
                  <th>Course</th>
                  <th className="c">E-Book</th>
                  <th className="c">Notes</th>
                  <th className="c">Videos</th>
                  <th className="c">Tests</th>
                  <th className="c">Price</th>
                  <th>Status</th>
                  <th className="r">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item, idx) => {
                  const it = item as typeof item & { category?: Named; subcategory?: Named; subject?: Named };
                  const where = [nameOf(it.category), nameOf(it.subcategory), nameOf(it.subject)].filter(Boolean).join(" › ");
                  const active = item?.status === "Active";
                  return (
                    <tr key={item?._id || idx}>
                      <td className="num">{idx + 1}</td>
                      <td className="ad-td-main" data-label="Course">
                        <div className="gcl-course">
                          {item?.courseImages ? <img src={mediaUrl(item.courseImages)} alt="" className="gcl-thumb" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} /> : <span className="gcl-thumb gcl-thumb-ph"><Icon name="book" size={16} /></span>}
                          <div className="min-w-0">
                            <div className="ad-cell-title">{item?.courseName || "Untitled course"}</div>
                            {where && <div className="ad-cell-sub">{where}</div>}
                          </div>
                        </div>
                      </td>
                      <td className="c ad-hide-m" data-label="E-Book"><Count n={count(item?.ebook)} /></td>
                      <td className="c ad-hide-m" data-label="Notes"><Count n={count(item?.studyNotes)} /></td>
                      <td className="c ad-hide-m" data-label="Videos"><Count n={count(item?.videoLectures)} /></td>
                      <td className="c" data-label="Tests"><Count n={count(item?.testSeries)} /></td>
                      <td className="c" data-label="Price">{Number(item?.coursePrice) > 0 ? `₹${item.coursePrice}` : <span className="ad-badge ad-badge-plain ad-badge-green">Free</span>}</td>
                      <td data-label="Status">
                        <button type="button" className={`ad-badge ${active ? "ad-badge-green" : "ad-badge-gray"} gcl-status`} disabled={busyId === item?._id}
                          onClick={() => toggleStatus(item?._id, item?.status)} title={active ? "Click to move to draft" : "Click to publish"}>
                          {busyId === item?._id ? "Saving…" : active ? "Published" : "Draft"}
                        </button>
                      </td>
                      <td className="r ad-td-actions">
                        <div className="ad-actions">
                          <button type="button" className="ad-icon-btn" title="Edit" onClick={() => navigate(`/gov-exam/${item?._id}`)}><Icon name="edit" size={17} /></button>
                          <button type="button" className="ad-icon-btn danger" title="Delete" onClick={() => { setdeleteId(item?._id); onOpen(); }}><Icon name="trash" size={17} /></button>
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

      <ConfirmModal isOpen={isOpen} onOpenChange={onOpenChange} title="Delete this course?"
        message="The course, its test series and its content will be removed for all students. This cannot be undone."
        onConfirm={deleteGovItem} onClose={() => setdeleteId("")} />
    </>
  );
}

function Count({ n }: { n: number }) {
  return n > 0 ? <span className="gcl-count">{n}</span> : <span className="ad-dot-no" title="Not added"><Icon name="x" size={12} /></span>;
}

const categoryTypeList = [
  { label: "Syllabus", id: "Syllabus" },
  { label: "Subject", id: "Subject" },
  { label: "Topic", id: "Topic" },
];
