// Options and completion rules for the student profile.

export const CLASS_OPTIONS = [
    "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12",
    "College 1st Year", "College 2nd Year", "College 3rd Year", "College 4th Year",
    "Graduate", "Post Graduate", "Preparing for Competitive Exams", "Other",
];

export const BOARD_OPTIONS = [
    "CBSE", "RBSE (Rajasthan Board)", "MP Board", "GSEB (Gujarat Board)", "ICSE", "NIOS",
    "Other State Board", "University / College",
];

export const MEDIUM_OPTIONS = ["Hindi", "English", "Other"];

export const STREAM_OPTIONS = [
    "Science (PCM)", "Science (PCB)", "Science (PCMB)", "Commerce", "Arts / Humanities", "Vocational / Other",
];

export const GENDER_OPTIONS = [
    { value: "Male", label: "Male / पुरुष" },
    { value: "Female", label: "Female / महिला" },
    { value: "Other", label: "Other / अन्य" },
];

export const SUBJECT_OPTIONS = [
    "Mathematics", "Science", "English", "Hindi", "Social Science", "Sanskrit", "Computer",
    "Physics", "Chemistry", "Biology", "Accountancy", "Economics", "Business Studies",
    "History", "Geography", "Political Science",
];

export const CAREER_OPTIONS = [
    "Doctor", "Engineer", "Teacher", "Government Job", "Defence / Police", "CA / Commerce",
    "IT / Software", "Business", "Lawyer", "Not decided yet", "Other",
];

/** Stream is asked only from Class 11 onwards. */
export function needsStream(currentClass?: string) {
    return !!currentClass && !/^Class ([5-9]|10)$/.test(currentClass);
}

export interface StudentProfileLike {
    firstName?: string; lastName?: string; state?: string; city?: string; pincode?: string;
    gender?: string; dateOfBirth?: string; fatherName?: string; whatsappNo?: string; village?: string;
    currentClass?: string; board?: string; medium?: string; stream?: string; schoolName?: string;
    subjects?: string[]; careerGoal?: string;
}

const CHECKS: { key: keyof StudentProfileLike; label: string; when?: (p: StudentProfileLike) => boolean }[] = [
    { key: "firstName", label: "Name" },
    { key: "state", label: "State" },
    { key: "city", label: "City" },
    { key: "pincode", label: "Pincode" },
    { key: "gender", label: "Gender" },
    { key: "dateOfBirth", label: "Date of birth" },
    { key: "fatherName", label: "Father's name" },
    { key: "whatsappNo", label: "WhatsApp number" },
    { key: "village", label: "Village / Town" },
    { key: "currentClass", label: "Class" },
    { key: "board", label: "Board" },
    { key: "medium", label: "Medium" },
    { key: "stream", label: "Stream", when: (p) => needsStream(p.currentClass) },
    { key: "schoolName", label: "School / College" },
    { key: "subjects", label: "Favourite subjects" },
    { key: "careerGoal", label: "Career goal" },
];

export function getProfileCompletion(p?: StudentProfileLike | null) {
    if (!p) return { percent: 0, missing: CHECKS.map(c => c.label) };
    const applicable = CHECKS.filter(c => !c.when || c.when(p));
    const missing = applicable
        .filter(c => {
            const v = p[c.key];
            return Array.isArray(v) ? v.length === 0 : !String(v ?? "").trim();
        })
        .map(c => c.label);
    const percent = Math.round(((applicable.length - missing.length) / applicable.length) * 100);
    return { percent, missing };
}
