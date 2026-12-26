import { useMemo, useState } from "react";
import { Link } from "react-router";
import CalenderGreyIcon from "@/svg/CalenderGreyIcon";
import UseHomeDetails from "../home/hook/useHomeDetails";
import ReferEarnList from "./components/earn-list/ReferEarnList";
import UsePurchasedCourseDetails from "./hook/usePurchasedCourseDetails";
import UseTestHistory from "./hook/useTestHistory";
import TestTopic from "./components/test-series/TestTopic";
import { FEATURES } from "@/config/features";

/** "First Flight Ch 1: A Letter to God" -> "First Flight"; "Ch 3: Polynomials" -> "" */
function topicGroup(name = "") {
    const m = name.match(/^(.*?)\s*(?:Ch\s*\d+|Poems?)\s*:/i);
    if (m && m[1].trim()) return m[1].trim();
    const g = name.match(/^(Grammar)\s*:/i);
    return g ? g[1] : "";
}

export default function MyLearnCourseContent() {
    const { purchasedCourseDetails: course } = UsePurchasedCourseDetails();
    const { courseListData } = UseHomeDetails();
    const { handleGetTestHistory, testHistory, toggleHistory, currentIndex } = UseTestHistory();
    const [query, setQuery] = useState("");
    const [group, setGroup] = useState("All");

    const topics = useMemo(() => course?.testSeries || [], [course]);
    const groups = useMemo(() => {
        const list = Array.from(new Set(topics.map(t => topicGroup(t.topicName)).filter(Boolean)));
        return list.length > 1 ? ["All", ...list] : [];
    }, [topics]);

    const attempted = topics.filter(t => t.percentage !== null && t.percentage !== undefined);
    const avgScore = attempted.length ? Math.round(attempted.reduce((s, t) => s + (t.percentage || 0), 0) / attempted.length) : null;
    const progress = Math.round(course?.overallProgress || 0);
    const similar = courseListData
        .filter(c => c?._id !== course?._id && c?.courseName !== course?.courseName)
        .slice(0, 4);

    const visible = topics
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => group === "All" || topicGroup(t.topicName) === group)
        .filter(({ t }) => !query.trim() || t.topicName.toLowerCase().includes(query.trim().toLowerCase()));

    return (
        <div className="mlc-page">
            {/* Breadcrumb */}
            <div className="mlc-breadcrumb">
                <Link to="/my-learning" className="shrink-0 whitespace-nowrap hover:text-[#7c3aed]">My Learning</Link>
                <span className="mx-1.5 text-gray-300">/</span>
                <span className="truncate text-gray-700">{course?.courseName}</span>
            </div>

            <div className="mlc-layout">
                <div className="mlc-main">
                    {/* Hero */}
                    <div className="mlc-hero">
                        <img src={course?.courseImages || "/course-img-dummy.png"} alt="" className="mlc-hero-img" />
                        <div className="mlc-hero-body">
                            <div className="flex flex-wrap items-center gap-2">
                                {course?.subcategory?.name && <span className="mlc-chip">{course.subcategory.name}</span>}
                                {course?.subject?.name && <span className="mlc-chip mlc-chip-soft">{course.subject.name}</span>}
                            </div>
                            <h1 className="mlc-title">{course?.courseName}</h1>
                            <div className="flex items-center gap-1.5 text-xs text-gray-500"><CalenderGreyIcon /> Valid for {course?.courseValidity || 0} days</div>

                            <div className="mlc-stats">
                                <div className="mlc-stat"><div className="mlc-stat-val">{topics.length}</div><div className="mlc-stat-label">Tests</div></div>
                                <div className="mlc-stat"><div className="mlc-stat-val">{attempted.length}</div><div className="mlc-stat-label">Attempted</div></div>
                                <div className="mlc-stat"><div className="mlc-stat-val">{avgScore !== null ? `${avgScore}%` : "—"}</div><div className="mlc-stat-label">Avg. score</div></div>
                            </div>

                            <div className="mt-3">
                                <div className="flex justify-between text-xs font-medium text-gray-500">
                                    <span>Course progress</span><span className="text-[#7c3aed]">{progress}%</span>
                                </div>
                                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-purple-100">
                                    <div className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a21caf] transition-all" style={{ width: `${progress}%` }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {FEATURES.referEarn && course?.expireStatus && (
                        <div className="refer-info-box">
                            <div className="refer-info-content">
                                <h6 className="refer-info-title">Referred by</h6>
                                <div className="refer-info-value">{course?.referName || "NA"}</div>
                            </div>
                        </div>
                    )}

                    {/* Tests */}
                    {topics.length > 0 ? (
                        <div className="mlc-section">
                            <div className="mlc-section-head">
                                <div>
                                    <div className="mlc-section-title">Test Series</div>
                                    <div className="text-xs text-gray-500">{topics.length} chapter-wise tests · {course?.testTime || 0} min each</div>
                                </div>
                                <input
                                    value={query}
                                    onChange={e => setQuery(e.target.value)}
                                    placeholder="Search chapter…"
                                    className="mlc-search"
                                />
                            </div>

                            {groups.length > 0 && (
                                <div className="mlc-groups">
                                    {groups.map(g => (
                                        <button key={g} type="button" onClick={() => setGroup(g)} className={`mlc-group ${group === g ? "mlc-group-on" : ""}`}>{g}</button>
                                    ))}
                                </div>
                            )}

                            <div className="flex flex-col gap-3">
                                {visible.map(({ t, i }) => (
                                    <TestTopic
                                        key={t._id}
                                        currIndex={i}
                                        testTime={course?.testTime}
                                        courseId={course?._id}
                                        topic={t}
                                        handleGetTestHistory={handleGetTestHistory}
                                        testHistory={testHistory}
                                        toggleHistory={toggleHistory}
                                        currentIndex={currentIndex}
                                    />
                                ))}
                                {visible.length === 0 && (
                                    <div className="rounded-xl border border-dashed border-purple-200 p-6 text-center text-sm text-gray-500">No chapter matches “{query}”</div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="mlc-section text-center text-sm text-gray-500">Content for this course will be added soon.</div>
                    )}
                </div>

                {/* Side column */}
                <aside className="mlc-side">
                    {FEATURES.referEarn && course?.expireStatus && <ReferEarnList courseId={course?._id} />}
                    {similar.length > 0 && (
                        <div className="mlc-section">
                            <div className="mlc-section-title mb-3">Similar Courses</div>
                            <div className="flex flex-col gap-3">
                                {similar.map((c, i) => (
                                    <Link to={`/home?courseId=${c?._id}`} key={c?._id || i} className="mlc-similar">
                                        <img src={c?.courseImages || "/course-img-dummy.png"} alt="" className="w-24 shrink-0 rounded-lg object-cover aspect-video" />
                                        <div className="min-w-0">
                                            <div className="line-clamp-2 text-sm font-semibold text-gray-800" title={c?.courseName}>{c?.courseName || "-"}</div>
                                            <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500"><CalenderGreyIcon /> {c?.courseValidity || 0} days</div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    )
}
