import { forwardRef, useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { ErrResp } from "@/config/axios-instance";
import { handleUpdateStudentDetails, type StudentDetailsData } from "@/services/profile.service";
import {
    BOARD_OPTIONS, CAREER_OPTIONS, CLASS_OPTIONS, GENDER_OPTIONS, MEDIUM_OPTIONS,
    STREAM_OPTIONS, SUBJECT_OPTIONS, needsStream,
} from "@/constants/student-profile";
import type { ProfileDetailsDataI } from "../../hooks/useProfileDetails";

type FormState = Required<StudentDetailsData>;

const EMPTY: FormState = {
    gender: "", dateOfBirth: "", fatherName: "", whatsappNo: "", village: "",
    currentClass: "", board: "", medium: "", stream: "", schoolName: "", subjects: [], careerGoal: "",
};

function fromProfile(p: ProfileDetailsDataI): FormState {
    return {
        gender: p?.gender || "", dateOfBirth: p?.dateOfBirth || "", fatherName: p?.fatherName || "",
        whatsappNo: p?.whatsappNo || "", village: p?.village || "", currentClass: p?.currentClass || "",
        board: p?.board || "", medium: p?.medium || "", stream: p?.stream || "",
        schoolName: p?.schoolName || "", subjects: p?.subjects || [], careerGoal: p?.careerGoal || "",
    };
}

const StudentDetails = forwardRef<HTMLDivElement, StudentDetailsProps>(function StudentDetails(
    { profile, getProfileDetails, startInEdit }, ref
) {
    const [isEdit, setIsEdit] = useState(false);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState<FormState>(EMPTY);
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

    useEffect(() => { if (!isEdit) setForm(fromProfile(profile)); }, [profile, isEdit]);
    useEffect(() => { if (startInEdit) setIsEdit(true); }, [startInEdit]);

    const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
        setForm(f => ({ ...f, [key]: value }));
        setErrors(e => ({ ...e, [key]: undefined }));
    };

    const toggleSubject = (s: string) =>
        set("subjects", form.subjects.includes(s) ? form.subjects.filter(x => x !== s) : [...form.subjects, s]);

    function validate() {
        const e: typeof errors = {};
        if (form.whatsappNo && !/^\d{10}$/.test(form.whatsappNo)) e.whatsappNo = "10 digit number daalein";
        if (form.dateOfBirth && new Date(form.dateOfBirth) > new Date()) e.dateOfBirth = "Sahi janm tithi chunein";
        if (!form.currentClass) e.currentClass = "Class chunein";
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    async function save() {
        if (!validate()) return;
        setSaving(true);
        try {
            const payload = { ...form, stream: needsStream(form.currentClass) ? form.stream : "" };
            await handleUpdateStudentDetails(payload);
            toast.success("Details save ho gayi!");
            setIsEdit(false);
            getProfileDetails();
        } catch (error) {
            toast.error((error as ErrResp)?.response?.data?.message || "Save nahi ho paya");
        } finally {
            setSaving(false);
        }
    }

    const showStream = needsStream(form.currentClass);
    const genderLabel = GENDER_OPTIONS.find(g => g.value === profile?.gender)?.label;
    const dob = profile?.dateOfBirth
        ? new Date(profile.dateOfBirth).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
        : "";

    return (
        <div ref={ref} className="profile-card scroll-mt-4">
            <div className="profile-card-head">
                <div>
                    <div className="profile-card-title">🎓 Padhai aur parivaar ki jaankari</div>
                    <div className="profile-card-sub">Isse hum aapke liye sahi course aur test suggest kar payenge</div>
                </div>
                {!isEdit && (
                    <button type="button" onClick={() => setIsEdit(true)} className="profile-edit-btn">✎ Edit</button>
                )}
            </div>

            {!isEdit ? (
                <>
                    <div className="profile-info-grid">
                        <Info label="Class" value={profile?.currentClass} />
                        <Info label="Board" value={profile?.board} />
                        <Info label="Medium" value={profile?.medium} />
                        {needsStream(profile?.currentClass) && <Info label="Stream" value={profile?.stream} />}
                        <Info label="School / College" value={profile?.schoolName} />
                        <Info label="Career goal" value={profile?.careerGoal} />
                        <Info label="Gender" value={genderLabel} />
                        <Info label="Date of birth" value={dob} />
                        <Info label="Father's name" value={profile?.fatherName} />
                        <Info label="WhatsApp" value={profile?.whatsappNo} />
                        <Info label="Village / Town" value={profile?.village} />
                    </div>
                    <div className="mt-4">
                        <div className="profile-info-label">Favourite subjects</div>
                        {profile?.subjects && profile.subjects.length > 0 ? (
                            <div className="mt-2 flex flex-wrap gap-2">
                                {profile.subjects.map(s => <span key={s} className="profile-chip profile-chip-on">{s}</span>)}
                            </div>
                        ) : <div className="profile-info-empty">Abhi nahi bhara</div>}
                    </div>
                </>
            ) : (
                <>
                    <div className="profile-form-section">Padhai</div>
                    <div className="profile-form-grid">
                        <Field label="Class *" error={errors.currentClass}>
                            <select value={form.currentClass} onChange={e => set("currentClass", e.target.value)} className="profile-input">
                                <option value="">Class chunein</option>
                                {CLASS_OPTIONS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </Field>
                        <Field label="Board">
                            <select value={form.board} onChange={e => set("board", e.target.value)} className="profile-input">
                                <option value="">Board chunein</option>
                                {BOARD_OPTIONS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </Field>
                        <Field label="Medium">
                            <select value={form.medium} onChange={e => set("medium", e.target.value)} className="profile-input">
                                <option value="">Medium chunein</option>
                                {MEDIUM_OPTIONS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </Field>
                        {showStream && (
                            <Field label="Stream">
                                <select value={form.stream} onChange={e => set("stream", e.target.value)} className="profile-input">
                                    <option value="">Stream chunein</option>
                                    {STREAM_OPTIONS.map(o => <option key={o}>{o}</option>)}
                                </select>
                            </Field>
                        )}
                        <Field label="School / College ka naam">
                            <input value={form.schoolName} maxLength={120} onChange={e => set("schoolName", e.target.value)} className="profile-input" placeholder="e.g. Govt. Sr. Sec. School, Banswara" />
                        </Field>
                        <Field label="Career goal">
                            <select value={form.careerGoal} onChange={e => set("careerGoal", e.target.value)} className="profile-input">
                                <option value="">Aage kya banna chahte hain?</option>
                                {CAREER_OPTIONS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </Field>
                    </div>

                    <div className="mt-4">
                        <div className="profile-info-label">Favourite subjects (ek ya zyada chunein)</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {SUBJECT_OPTIONS.map(s => (
                                <button type="button" key={s} onClick={() => toggleSubject(s)}
                                    className={`profile-chip ${form.subjects.includes(s) ? "profile-chip-on" : ""}`}>
                                    {form.subjects.includes(s) ? "✓ " : ""}{s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="profile-form-section mt-6">Vyaktigat aur parivaar</div>
                    <div className="profile-form-grid">
                        <Field label="Gender">
                            <select value={form.gender} onChange={e => set("gender", e.target.value)} className="profile-input">
                                <option value="">Chunein</option>
                                {GENDER_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                            </select>
                        </Field>
                        <Field label="Date of birth" error={errors.dateOfBirth}>
                            <input type="date" value={form.dateOfBirth} max={new Date().toISOString().slice(0, 10)} onChange={e => set("dateOfBirth", e.target.value)} className="profile-input" />
                        </Field>
                        <Field label="Pita ka naam (Father's name)">
                            <input value={form.fatherName} maxLength={80} onChange={e => set("fatherName", e.target.value)} className="profile-input" placeholder="Father's name" />
                        </Field>
                        <Field label="WhatsApp number" error={errors.whatsappNo}>
                            <input inputMode="numeric" value={form.whatsappNo} maxLength={10} onChange={e => set("whatsappNo", e.target.value.replace(/\D/g, ""))} className="profile-input" placeholder="10 digit mobile number" />
                        </Field>
                        <Field label="Gaon / Kasba (Village / Town)">
                            <input value={form.village} maxLength={80} onChange={e => set("village", e.target.value)} className="profile-input" placeholder="Village / Town" />
                        </Field>
                    </div>

                    <div className="mt-6 flex flex-wrap justify-end gap-3">
                        <button type="button" onClick={() => { setIsEdit(false); setErrors({}); }} className="profile-btn-secondary" disabled={saving}>Cancel</button>
                        <button type="button" onClick={save} className="profile-btn-primary" disabled={saving}>{saving ? "Saving..." : "Save details"}</button>
                    </div>
                </>
            )}
        </div>
    );
});

export default StudentDetails;

function Info({ label, value }: { label: string, value?: string }) {
    return (
        <div className="profile-info-item">
            <div className="profile-info-label">{label}</div>
            {value ? <div className="profile-info-value">{value}</div> : <div className="profile-info-empty">Abhi nahi bhara</div>}
        </div>
    );
}

function Field({ label, error, children }: { label: string, error?: string, children: React.ReactNode }) {
    return (
        <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-gray-600">{label}</span>
            {children}
            {error && <span className="text-xs text-red-500">{error}</span>}
        </label>
    );
}

interface StudentDetailsProps {
    profile: ProfileDetailsDataI,
    getProfileDetails: () => void,
    startInEdit?: boolean,
}
