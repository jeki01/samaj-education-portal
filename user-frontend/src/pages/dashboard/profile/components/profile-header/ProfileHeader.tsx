import { getProfileCompletion } from "@/constants/student-profile";
import type { ProfileDetailsDataI } from "../../hooks/useProfileDetails";

export default function ProfileHeader({ profile, onCompleteClick }: ProfileHeaderProps) {
    const fullName = [profile?.firstName, profile?.middleName, profile?.lastName].filter(Boolean).join(" ") || "Student";
    const initials = ([profile?.firstName?.[0], profile?.lastName?.[0]].filter(Boolean).join("") || "S").toUpperCase();
    const { percent, missing } = getProfileCompletion(profile);
    const badges = [profile?.currentClass, profile?.board, profile?.medium && `${profile.medium} Medium`, profile?.stream].filter(Boolean) as string[];
    const place = [profile?.village, profile?.city, profile?.state].filter(Boolean).join(", ");
    const memberSince = profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "";

    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#4c1d95] via-[#6d28d9] to-[#a21caf] p-5 sm:p-6 text-white shadow-lg">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-orange-400/20" />

            <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-full bg-white text-2xl sm:text-3xl font-bold text-[#6d28d9] ring-4 ring-white/30">
                        {initials}
                    </div>
                    <div className="min-w-0">
                        <div className="truncate text-xl sm:text-2xl font-bold capitalize">{fullName}</div>
                        {profile?.email && <div className="truncate text-sm text-white/80">{profile.email}</div>}
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/75">
                            {place && <span>📍 {place}</span>}
                            {memberSince && <span>Member since {memberSince}</span>}
                        </div>
                        {badges.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-2">
                                {badges.map(b => (
                                    <span key={b} className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">{b}</span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="w-full md:w-72 rounded-xl bg-white/10 p-4 backdrop-blur">
                    <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold">Profile completion</span>
                        <span className="font-bold">{percent}%</span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
                        <div
                            className={`h-full rounded-full transition-all duration-700 ${percent === 100 ? "bg-green-400" : "bg-orange-400"}`}
                            style={{ width: `${percent}%` }}
                        />
                    </div>
                    {percent < 100 ? (
                        <>
                            <div className="mt-2 text-xs text-white/80 line-clamp-2" title={missing.join(", ")}>
                                Missing: {missing.slice(0, 3).join(", ")}{missing.length > 3 ? ` +${missing.length - 3}` : ""}
                            </div>
                            <button
                                type="button"
                                onClick={onCompleteClick}
                                className="mt-3 w-full rounded-lg bg-white py-2 text-sm font-semibold text-[#6d28d9] transition hover:bg-white/90"
                            >
                                Complete your profile →
                            </button>
                        </>
                    ) : (
                        <div className="mt-2 text-xs text-green-200">✓ Your profile is complete</div>
                    )}
                </div>
            </div>
        </div>
    )
}

interface ProfileHeaderProps {
    profile: ProfileDetailsDataI,
    onCompleteClick: () => void,
}
