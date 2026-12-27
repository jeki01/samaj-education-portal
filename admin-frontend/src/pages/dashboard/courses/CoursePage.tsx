import ConfirmModal from "@/ui/admin/ConfirmModal";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { useDisclosure } from "@heroui/react";
import { useState } from "react";
import useCourse, { type ListRespType } from "./hooks/useCourse";
import "./course-types.css";

type Kind = "Category" | "SubCategory";

export default function CoursePage() {
    const { countryList, stateList, handleStateList, setCountryId, handleCreateLocation, handleUpdateLocation, handleDeleteLocation } = useCourse();
    const [selected, setSelected] = useState<ListRespType | null>(null);
    const confirm = useDisclosure();
    const [toDelete, setToDelete] = useState<{ item: ListRespType; kind: Kind } | null>(null);

    const pick = (item: ListRespType) => {
        setSelected(item);
        setCountryId(item._id);
        handleStateList(item._id);
    };

    return (
        <>
            <PageHeader title="Categories" sub="Courses are grouped by category (e.g. School, Government Exams) and sub-category (e.g. Class 10, Railway)." />
            <div className="ct-grid">
                <TypeColumn
                    title="Categories" kind="Category" items={countryList || []} selectedId={selected?._id}
                    onPick={pick}
                    onCreate={(name) => handleCreateLocation(name, "Category")}
                    onUpdate={(id, name) => handleUpdateLocation(id, name, "Category")}
                    onDelete={(item) => { setToDelete({ item, kind: "Category" }); confirm.onOpen(); }}
                    canDelete={(item) => !(selected?._id === item._id && (stateList || []).length > 0)}
                    hint="Pick a category to see its sub-categories."
                />
                <TypeColumn
                    title={selected ? `Sub-categories of “${selected.name}”` : "Sub-categories"} kind="SubCategory" items={selected ? (stateList || []) : []}
                    disabled={!selected}
                    onCreate={(name) => handleCreateLocation(name, "SubCategory")}
                    onUpdate={(id, name) => handleUpdateLocation(id, name, "SubCategory")}
                    onDelete={(item) => { setToDelete({ item, kind: "SubCategory" }); confirm.onOpen(); }}
                    hint={selected ? "No sub-categories yet. Add the first one." : "Select a category on the left first."}
                />
            </div>
            <ConfirmModal isOpen={confirm.isOpen} onOpenChange={confirm.onOpenChange}
                title={`Delete “${toDelete?.item.name || ""}”?`}
                message={toDelete?.kind === "Category" ? "Courses that use this category will lose it." : "Courses that use this sub-category will lose it."}
                onConfirm={async () => {
                    if (!toDelete) return;
                    await handleDeleteLocation(toDelete.item._id, toDelete.kind);
                    if (toDelete.kind === "Category" && selected?._id === toDelete.item._id) setSelected(null);
                }}
                onClose={() => setToDelete(null)} />
        </>
    );
}

interface ColProps {
    title: string;
    kind: Kind;
    items: ListRespType[];
    selectedId?: string;
    disabled?: boolean;
    hint: string;
    onPick?: (item: ListRespType) => void;
    onCreate: (name: string) => Promise<"done" | "error">;
    onUpdate: (id: string, name: string) => Promise<"done" | "error">;
    onDelete: (item: ListRespType) => void;
    canDelete?: (item: ListRespType) => boolean;
}

function TypeColumn({ title, kind, items, selectedId, disabled, hint, onPick, onCreate, onUpdate, onDelete, canDelete }: ColProps) {
    const [adding, setAdding] = useState(false);
    const [name, setName] = useState("");
    const [editId, setEditId] = useState("");
    const [editName, setEditName] = useState("");
    const [busy, setBusy] = useState(false);

    const save = async () => {
        const v = name.trim();
        if (!v || busy) return;
        setBusy(true);
        const r = await onCreate(v);
        setBusy(false);
        if (r === "done") { setName(""); setAdding(false); }
    };
    const update = async () => {
        const v = editName.trim();
        if (!v || busy) return;
        setBusy(true);
        const r = await onUpdate(editId, v);
        setBusy(false);
        if (r === "done") setEditId("");
    };

    return (
        <section className={`ppa-card ct-col ${disabled ? "is-disabled" : ""}`}>
            <div className="ppa-card-head">
                <div className="ppa-card-title ct-title">{title}</div>
                <button type="button" className="ppa-btn ppa-btn-ghost ppa-btn-sm" disabled={disabled} onClick={() => setAdding(a => !a)}>
                    <Icon name={adding ? "close" : "plus"} size={14} />{adding ? "Cancel" : "Add"}
                </button>
            </div>
            {adding && (
                <form className="ct-add" onSubmit={(e) => { e.preventDefault(); save(); }}>
                    <input autoFocus className="ppa-input" placeholder={kind === "Category" ? "Category name, e.g. School" : "Sub-category name, e.g. Class 10"} value={name} onChange={e => setName(e.target.value)} />
                    <button type="submit" className="ppa-btn ppa-btn-primary" disabled={!name.trim() || busy}>{busy ? "Saving…" : "Save"}</button>
                </form>
            )}
            {items.length === 0 ? (
                <div className="ct-hint">{hint}</div>
            ) : (
                <ul className="ct-list">
                    {items.map(item => (
                        <li key={item._id} className={`ct-row ${selectedId === item._id ? "on" : ""} ${onPick ? "pickable" : ""}`}
                            onClick={() => { if (onPick && editId !== item._id) onPick(item); }}>
                            {editId === item._id ? (
                                <form className="ct-edit" onSubmit={(e) => { e.preventDefault(); update(); }} onClick={e => e.stopPropagation()}>
                                    <input autoFocus className="ppa-input" value={editName} onChange={e => setEditName(e.target.value)} />
                                    <button type="submit" className="ppa-btn ppa-btn-primary ppa-btn-sm" disabled={busy}>Save</button>
                                    <button type="button" className="ppa-btn ppa-btn-outline ppa-btn-sm" onClick={() => setEditId("")}>Cancel</button>
                                </form>
                            ) : (
                                <>
                                    <span className="ct-name">{item.name}</span>
                                    <span className="ppa-actions" onClick={e => e.stopPropagation()}>
                                        <button type="button" className="ppa-icon-btn" title="Rename" onClick={() => { setEditId(item._id); setEditName(item.name); }}><Icon name="edit" size={16} /></button>
                                        <button type="button" className="ppa-icon-btn danger" title={canDelete && !canDelete(item) ? "Delete its sub-categories first" : "Delete"}
                                            disabled={canDelete ? !canDelete(item) : false} onClick={() => onDelete(item)}><Icon name="trash" size={16} /></button>
                                    </span>
                                    {onPick && <Icon name="chevron" size={16} className="ct-go" />}
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
