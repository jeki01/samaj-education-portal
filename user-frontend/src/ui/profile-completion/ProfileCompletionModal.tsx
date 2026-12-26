import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Modal, ModalBody, ModalContent } from "@heroui/react";
import { handleGetProfileDetails } from "@/services/profile.service";
import { getProfileCompletion } from "@/constants/student-profile";

const DISMISS_KEY = "pp_profile_prompt_dismissed_at";
const SNOOZE_MS = 24 * 60 * 60 * 1000;

/** Asks a logged-in student to complete their profile (at most once a day). */
export default function ProfileCompletionModal() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [state, setState] = useState<{ percent: number, missing: string[], name: string }>({ percent: 0, missing: [], name: "" });

    useEffect(() => {
        if (location.pathname === "/profile") return;
        const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
        if (Date.now() - dismissedAt < SNOOZE_MS) return;

        let cancelled = false;
        handleGetProfileDetails()
            .then(resp => {
                const profile = resp?.data?.data;
                if (cancelled || !profile) return;
                const { percent, missing } = getProfileCompletion(profile);
                if (percent < 100) {
                    setState({ percent, missing, name: profile.firstName || "" });
                    setIsOpen(true);
                }
            })
            .catch(() => { /* not critical */ });
        return () => { cancelled = true; };
        // check once per session load
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function later() {
        localStorage.setItem(DISMISS_KEY, String(Date.now()));
        setIsOpen(false);
    }

    function complete() {
        localStorage.setItem(DISMISS_KEY, String(Date.now()));
        setIsOpen(false);
        navigate("/profile?complete=1");
    }

    return (
        <Modal isOpen={isOpen} onOpenChange={(open) => { if (!open) later(); }} placement="center" size="md" backdrop="blur">
            <ModalContent>
                <ModalBody className="p-0">
                    <div className="rounded-t-xl bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#a21caf] px-6 pb-6 pt-7 text-center text-white">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-3xl">🎓</div>
                        <div className="mt-3 text-xl font-bold">
                            {state.name ? `Namaste ${state.name}!` : "Namaste!"}
                        </div>
                        <div className="mt-1 text-sm text-white/85">Apni profile poori karein, taaki hum aapke liye sahi course aur test suggest kar sakein.</div>
                    </div>
                    <div className="px-6 pb-6 pt-5">
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-semibold text-gray-700">Profile completion</span>
                            <span className="font-bold text-purple-700">{state.percent}%</span>
                        </div>
                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-purple-100">
                            <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-purple-600" style={{ width: `${state.percent}%` }} />
                        </div>
                        {state.missing.length > 0 && (
                            <div className="mt-4">
                                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">Abhi baaki hai</div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {state.missing.slice(0, 6).map(m => (
                                        <span key={m} className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-1 text-xs text-purple-700">{m}</span>
                                    ))}
                                    {state.missing.length > 6 && <span className="px-1 py-1 text-xs text-gray-500">+{state.missing.length - 6} aur</span>}
                                </div>
                            </div>
                        )}
                        <div className="mt-6 flex gap-3">
                            <button type="button" onClick={later} className="flex-1 rounded-lg bg-gray-100 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200">Baad mein</button>
                            <button type="button" onClick={complete} className="flex-[2] rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#a21caf] py-2.5 text-sm font-semibold text-white hover:opacity-95">Profile पूरी करें →</button>
                        </div>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
}
