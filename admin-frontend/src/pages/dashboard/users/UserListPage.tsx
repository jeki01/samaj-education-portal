import { formatDateToDDMMYYYY } from "@/helper/global.helper";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { EmptyState, TableSkeleton } from "@/ui/admin/States";
import { Modal, ModalBody, ModalContent, ModalHeader, useDisclosure } from "@heroui/react";
import { useState } from "react";
import { toast } from "react-toastify";
import useUsers, { type ModeFilter, type UserItem } from "./hooks/useUsers";
import "./user-list.css";

const fullName = (u: UserItem) => [u.firstName, u.middleName, u.lastName].filter(Boolean).join(" ") || "—";
const initials = (u: UserItem) => ((u.firstName?.[0] ?? "") + (u.lastName?.[0] ?? "")).toUpperCase() || "?";
const place = (u: UserItem) => [u.village, u.city, u.state].filter(Boolean).join(", ") || "—";
const catName = (c: UserItem["category"]) => (!c ? "—" : typeof c === "object" ? c.name || "—" : String(c));

export default function UserListPage() {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const { users, pagination, loading, search, mode, handleSearchChange, changeMode, goToPage, selectedUser, fetchUserDetail, detailLoading, fetchAllForExport } = useUsers();
    const [exporting, setExporting] = useState(false);

    const { page, totalPages, total, limit } = pagination;
    const startIdx = (page - 1) * limit;
    const first = Math.max(1, Math.min(page - 2, totalPages - 4));
    const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => first + i);

    async function exportExcel() {
        setExporting(true);
        try {
            const [rows, XLSX] = await Promise.all([fetchAllForExport(), import("xlsx")]);
            const data = rows.map((u, i) => ({
                "#": i + 1, Name: fullName(u), Mobile: u.mobileNo || "", Email: u.email || "", Mode: u.examType || "",
                Class: u.currentClass || "", Board: u.board || "", Medium: u.medium || "", School: u.schoolName || "",
                Gender: u.gender || "", "Father's name": u.fatherName || "", WhatsApp: u.whatsappNo || "",
                Village: u.village || "", City: u.city || "", State: u.state || "", Pincode: u.pincode || "",
                "Mobile verified": u.isMobileVerified ? "Yes" : "No", "Email verified": u.isEmailVerified ? "Yes" : "No",
                Joined: u.createdAt ? formatDateToDDMMYYYY(u.createdAt) : "",
            }));
            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Users");
            XLSX.writeFile(wb, `panchal-pragati-users-${new Date().toISOString().slice(0, 10)}.xlsx`);
            toast.success(`Exported ${rows.length} users`);
        } catch {
            toast.error("Export failed. Please try again.");
        } finally {
            setExporting(false);
        }
    }

    const modes: { id: ModeFilter; label: string }[] = [{ id: "", label: "All" }, { id: "exam", label: "Exam" }, { id: "skills", label: "Skills" }];

    return (
        <>
            <PageHeader
                title="Users"
                sub={loading && !total ? "\u00a0" : `${total.toLocaleString("en-IN")} ${mode ? `${mode} ` : ""}user${total === 1 ? "" : "s"}${search ? ` matching “${search}”` : ""}`}
                actions={<button type="button" className="ppa-btn ppa-btn-outline" onClick={exportExcel} disabled={exporting || total === 0}><Icon name="download" size={15} />{exporting ? "Exporting…" : "Export Excel"}</button>}
            />

            <div className="ppa-card">
                <div className="ppa-toolbar">
                    <label className="ppa-search">
                        <Icon name="search" size={16} />
                        <input value={search} onChange={e => handleSearchChange(e.target.value)} placeholder="Search name, mobile, email, city…" aria-label="Search users" />
                    </label>
                    <div className="ppa-seg" role="tablist" aria-label="Filter by mode">
                        {modes.map(m => <button key={m.id || "all"} type="button" className={mode === m.id ? "on" : ""} onClick={() => changeMode(m.id)}>{m.label}</button>)}
                    </div>
                </div>

                {loading ? <TableSkeleton rows={8} /> : users.length === 0 ? (
                    <EmptyState icon="users" title="No users found" sub={search ? "Try another search." : "New sign-ups will appear here."} />
                ) : (
                    <div className="ppa-table-wrap">
                        <table className="ppa-table">
                            <thead>
                                <tr>
                                    <th className="num">#</th>
                                    <th>User</th>
                                    <th>Mobile</th>
                                    <th>Mode</th>
                                    <th>Class</th>
                                    <th>Place</th>
                                    <th className="c">Verified</th>
                                    <th>Joined</th>
                                    <th className="r"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u, idx) => (
                                    <tr key={u._id}>
                                        <td className="num">{startIdx + idx + 1}</td>
                                        <td className="ppa-td-main" data-label="User">
                                            <div className="ul-user">
                                                <span className="ul-avatar">{initials(u)}</span>
                                                <div className="min-w-0">
                                                    <div className="ppa-cell-title ul-trunc">{fullName(u)}</div>
                                                    <div className="ppa-cell-sub ul-trunc">{u.email || "—"}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td data-label="Mobile">{u.mobileNo || "—"}</td>
                                        <td data-label="Mode"><span className={`ppa-badge ppa-badge-plain ${u.examType === "skills" ? "ppa-badge-green" : "ppa-badge-violet"}`}>{u.examType === "skills" ? "Skills" : u.examType === "exam" ? "Exam" : (u.examType || "—")}</span></td>
                                        <td data-label="Class" className="ul-nowrap">{u.currentClass ? <span>{u.currentClass}{u.board ? <span className="ppa-cell-sub"> · {u.board}</span> : null}</span> : <span className="ul-muted">—</span>}</td>
                                        <td data-label="Place" className="ppa-hide-m"><span className="ul-trunc ul-place">{place(u)}</span></td>
                                        <td className="c ppa-hide-m" data-label="Verified">
                                            <span className="ul-ver">
                                                <span className={u.isMobileVerified ? "on" : ""} title={u.isMobileVerified ? "Mobile verified" : "Mobile not verified"}>Mobile</span>
                                                <span className={u.isEmailVerified ? "on" : ""} title={u.isEmailVerified ? "Email verified" : "Email not verified"}>Email</span>
                                            </span>
                                        </td>
                                        <td data-label="Joined" className="ul-muted ul-nowrap ppa-hide-m">{u.createdAt ? formatDateToDDMMYYYY(u.createdAt) : "—"}</td>
                                        <td className="r ppa-td-actions">
                                            <button type="button" className="ppa-btn ppa-btn-ghost ppa-btn-sm" onClick={() => { fetchUserDetail(u._id); onOpen(); }}><Icon name="eye" size={14} />View</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {!loading && total > 0 && (
                    <div className="ppa-pager">
                        <span>Showing {startIdx + 1}–{Math.min(page * limit, total)} of {total.toLocaleString("en-IN")}</span>
                        <div className="ppa-pager-btns">
                            <button type="button" disabled={page <= 1} onClick={() => goToPage(page - 1)} aria-label="Previous page">‹</button>
                            {pages.map(p => <button type="button" key={p} className={p === page ? "on" : ""} onClick={() => goToPage(p)}>{p}</button>)}
                            <button type="button" disabled={page >= totalPages} onClick={() => goToPage(page + 1)} aria-label="Next page">›</button>
                        </div>
                    </div>
                )}
            </div>

            <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl" placement="center" scrollBehavior="inside" classNames={{ base: "m-3 rounded-2xl max-h-[90vh]" }}>
                <ModalContent>
                    {() => (
                        <>
                            <ModalHeader className="flex items-center gap-3 border-b border-[#ebe7f5]">
                                <span className="ul-avatar ul-avatar-lg">{selectedUser ? initials(selectedUser) : "…"}</span>
                                <div className="min-w-0">
                                    <div className="text-[17px] font-extrabold truncate">{selectedUser ? fullName(selectedUser) : "Loading…"}</div>
                                    {selectedUser && <div className="text-[12px] font-normal text-[#6b6889]">Joined {selectedUser.createdAt ? formatDateToDDMMYYYY(selectedUser.createdAt) : "—"} · {selectedUser.examType === "skills" ? "Skills mode" : "Exam mode"}</div>}
                                </div>
                            </ModalHeader>
                            <ModalBody className="py-5">
                                {detailLoading || !selectedUser ? (
                                    <div className="flex flex-col gap-3">{[0, 1, 2, 3].map(i => <div key={i} className="ppa-skel" style={{ height: 40 }} />)}</div>
                                ) : (
                                    <div className="ul-detail">
                                        <Section title="Contact" rows={[
                                            ["Mobile", selectedUser.mobileNo], ["WhatsApp", selectedUser.whatsappNo], ["Email", selectedUser.email],
                                            ["Mobile verified", selectedUser.isMobileVerified ? "Yes" : "No"], ["Email verified", selectedUser.isEmailVerified ? "Yes" : "No"],
                                        ]} />
                                        <Section title="Student" rows={[
                                            ["Class", selectedUser.currentClass], ["Board", selectedUser.board], ["Medium", selectedUser.medium], ["Stream", selectedUser.stream],
                                            ["School / College", selectedUser.schoolName], ["Subjects", (selectedUser.subjects || []).join(", ")], ["Career goal", selectedUser.careerGoal],
                                            ["Category", catName(selectedUser.category)],
                                        ]} />
                                        <Section title="Personal" rows={[
                                            ["Gender", selectedUser.gender], ["Date of birth", selectedUser.dateOfBirth], ["Father's name", selectedUser.fatherName],
                                        ]} />
                                        <Section title="Address" rows={[
                                            ["Village / Town", selectedUser.village], ["City", selectedUser.city], ["State", selectedUser.state], ["Pincode", selectedUser.pincode],
                                        ]} />
                                    </div>
                                )}
                            </ModalBody>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </>
    );
}

function Section({ title, rows }: { title: string; rows: [string, string | undefined][] }) {
    return (
        <section className="ul-sec">
            <h3>{title}</h3>
            <dl>
                {rows.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd className={v ? "" : "empty"}>{v || "Not filled"}</dd></div>
                ))}
            </dl>
        </section>
    );
}
