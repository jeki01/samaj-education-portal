import ConfirmModal from "@/ui/admin/ConfirmModal";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { EmptyState, TableSkeleton } from "@/ui/admin/States";
import InputSelect from "@/ui/select-input/InputSelect";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { useEffect, useMemo, useState } from "react";
import "../list-pages.css";
import UseCreateCourse from "../gov-exam/hooks/useCreateCourse";
import UseSubjectType from "./hook/useSubjectType";

export default function SubjectType() {
    const { loading, cancelForm, isNewFeild, isEdit, isOpen, onOpen, onOpenChange, handleAddNewField, handleEditNote, handleDeleteSubject, setDeleteIndex, formik, subjectListData } = UseSubjectType();
    const { CategoryList, SubCategoryList, handleStateList } = UseCreateCourse();
    const [q, setQ] = useState("");

    useEffect(() => {
        if (formik.values.category) handleStateList(formik.values.category);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formik.values.category]);

    const rows = useMemo(() => {
        const s = q.trim().toLowerCase();
        const list = subjectListData || [];
        return s ? list.filter(r => [r.name, r.category?.name, r.subcategory?.name].join(" ").toLowerCase().includes(s)) : list;
    }, [subjectListData, q]);

    const newBtn = <button type="button" className="ppa-btn ppa-btn-primary" onClick={handleAddNewField}><Icon name="plus" size={16} />New subject</button>;

    return (
        <>
            <PageHeader title="Subjects" sub="Subjects belong to a category and sub-category, e.g. School › Class 10 › Science." actions={newBtn} />
            <div className="ppa-card">
                <div className="ppa-toolbar">
                    <label className="ppa-search">
                        <Icon name="search" size={16} />
                        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search subject or category…" aria-label="Search subjects" />
                    </label>
                </div>
                {loading ? <TableSkeleton /> : rows.length === 0 ? (
                    <EmptyState icon="tag" title={q ? "No subject matches" : "No subjects yet"} sub={q ? "Try another search." : "Add subjects so courses can be organised."} action={!q && newBtn} />
                ) : (
                    <div className="ppa-table-wrap">
                        <table className="ppa-table">
                            <thead><tr><th className="num">#</th><th>Subject</th><th>Category</th><th>Sub-category</th><th className="r">Actions</th></tr></thead>
                            <tbody>
                                {rows.map((r, idx) => (
                                    <tr key={r._id}>
                                        <td className="num">{idx + 1}</td>
                                        <td className="ppa-td-main" data-label="Subject"><div className="ppa-cell-title">{r.name || "—"}</div></td>
                                        <td data-label="Category">{r.category?.name || "—"}</td>
                                        <td data-label="Sub-category">{r.subcategory?.name || "—"}</td>
                                        <td className="r ppa-td-actions">
                                            <div className="ppa-actions">
                                                <button type="button" className="ppa-icon-btn" title="Edit" onClick={() => handleEditNote(r._id, r.category?._id, r.subcategory?._id, r.name)}><Icon name="edit" size={17} /></button>
                                                <button type="button" className="ppa-icon-btn danger" title="Delete" onClick={() => { setDeleteIndex(r._id); onOpen(); }}><Icon name="trash" size={17} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <Modal isOpen={isNewFeild} onOpenChange={(o) => { if (!o) cancelForm(); }} placement="center" classNames={{ base: "m-3 rounded-2xl" }}>
                <ModalContent>
                    <form onSubmit={(e) => { e.preventDefault(); formik.submitForm(); }}>
                        <ModalHeader className="text-[17px] font-extrabold">{isEdit ? "Edit subject" : "New subject"}</ModalHeader>
                        <ModalBody className="gap-3">
                            <InputSelect compact levelName="Category" base="w-full !max-w-full" items={CategoryList} placeholder="Choose category" id="category" setFieldValue={formik.setFieldValue} className="w-full st-field" defaultSelectedKey={formik.values.category} />
                            <InputSelect compact levelName="Sub-category" base="w-full !max-w-full" items={SubCategoryList} placeholder={formik.values.category ? "Choose sub-category" : "Choose a category first"} id="subcategory" setFieldValue={formik.setFieldValue} className="w-full st-field" defaultSelectedKey={formik.values.subcategory} />
                            <label className="st-field">
                                <span className="st-label">Subject name</span>
                                <input id="name" name="name" className="ppa-input" placeholder="e.g. Science" value={formik.values.name} onChange={formik.handleChange} />
                            </label>
                        </ModalBody>
                        <ModalFooter>
                            <button type="button" className="ppa-btn ppa-btn-outline" onClick={cancelForm}>Cancel</button>
                            <button type="submit" className="ppa-btn ppa-btn-primary" disabled={formik.isSubmitting}>{isEdit ? "Save changes" : "Add subject"}</button>
                        </ModalFooter>
                    </form>
                </ModalContent>
            </Modal>

            <ConfirmModal isOpen={isOpen} onOpenChange={onOpenChange} title="Delete this subject?" message="Courses linked to this subject will no longer show it." onConfirm={handleDeleteSubject} onClose={() => setDeleteIndex(null)} />
        </>
    );
}
