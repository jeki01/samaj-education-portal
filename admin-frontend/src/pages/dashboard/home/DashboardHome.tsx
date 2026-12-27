import type { ErrResp } from "@/config/axios-instance";
import { checkAuthUserHelper } from "@/helper/global.helper";
import { getAdminStats } from "@/services/user.service";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./dashboard-home.css";

interface Stats {
    users: { total: number; today: number; week: number; month: number; exam: number; skills: number; withClass: number };
    signups: { date: string; count: number }[];
    recentUsers: { _id: string; firstName?: string; lastName?: string; email?: string; mobileNo?: string; examType?: string; currentClass?: string; city?: string; createdAt?: string }[];
    content: { govCourses: number; govPublished: number; competitions: number; competitionsLive: number; skillCourses: number; skillBundles: number };
    activity: { courseEnrollments: number; testRegistrations: number; bundleEnrollments: number; testAttempts: number; skillAttempts: number };
}

const fmt = (n?: number) => (n ?? 0).toLocaleString("en-IN");
function ago(iso?: string) {
    if (!iso) return "";
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`;
    if (s < 86400) return `${Math.round(s / 3600)} h ago`;
    return `${Math.round(s / 86400)} d ago`;
}

export default function DashboardHome() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [error, setError] = useState(false);

    const load = async () => {
        setError(false);
        try {
            const resp = await getAdminStats();
            setStats(resp?.data?.data || null);
        } catch (e) {
            setError(true);
            checkAuthUserHelper(e as ErrResp);
        }
    };
    useEffect(() => { load(); }, []);

    const max = Math.max(1, ...(stats?.signups || []).map(d => d.count));
    const signups14 = (stats?.signups || []).reduce((a, d) => a + d.count, 0);

    const kpis = [
        { label: "Total users", value: stats?.users.total, sub: `+${fmt(stats?.users.today)} today · +${fmt(stats?.users.week)} this week`, icon: "users", tone: "violet", to: "/users" },
        { label: "Courses", value: stats?.content.govCourses, sub: `${fmt(stats?.content.govPublished)} published`, icon: "book", tone: "blue", to: "/gov-exam" },
        { label: "Competitions", value: stats?.content.competitions, sub: `${fmt(stats?.content.competitionsLive)} live`, icon: "trophy", tone: "amber", to: "/competition-exam" },
        { label: "Skill courses", value: stats?.content.skillCourses, sub: `${fmt(stats?.content.skillBundles)} bundle${stats?.content.skillBundles === 1 ? "" : "s"}`, icon: "tool", tone: "teal", to: "/skill-course" },
    ];
    const activity = [
        { label: "Course enrollments", value: stats?.activity.courseEnrollments },
        { label: "Competition registrations", value: stats?.activity.testRegistrations },
        { label: "Bundle enrollments", value: stats?.activity.bundleEnrollments },
        { label: "Test attempts", value: stats?.activity.testAttempts },
        { label: "Skill assessments", value: stats?.activity.skillAttempts },
    ];
    const quick = [
        { to: "/gov-exam/create-course", label: "New course", icon: "book" },
        { to: "/competition-exam/create-course", label: "New competition", icon: "trophy" },
        { to: "/skill-course/create-course?type=create", label: "New skill course", icon: "tool" },
        { to: "/users", label: "View users", icon: "users" },
    ];

    return (
        <div className="dh">
            <PageHeader
                title="Dashboard"
                sub="A quick look at students, content and activity on Panchal Pragati."
                actions={<button type="button" className="ppa-btn ppa-btn-outline" onClick={load}><Icon name="refresh" size={15} />Refresh</button>}
            />

            {error && (
                <div className="dh-error">Could not load the numbers. <button type="button" onClick={load}>Try again</button></div>
            )}

            <div className="dh-kpis">
                {kpis.map(k => (
                    <Link key={k.label} to={k.to} className={`ppa-card dh-kpi tone-${k.tone}`}>
                        <span className="dh-kpi-icon"><Icon name={k.icon} size={20} /></span>
                        <div className="dh-kpi-label">{k.label}</div>
                        {stats ? <div className="dh-kpi-value">{fmt(k.value)}</div> : <div className="ppa-skel" style={{ height: 30, width: 80, margin: "4px 0" }} />}
                        <div className="dh-kpi-sub">{stats ? k.sub : "\u00a0"}</div>
                    </Link>
                ))}
            </div>

            <div className="dh-grid">
                <section className="ppa-card">
                    <div className="ppa-card-head">
                        <div>
                            <div className="ppa-card-title">New sign-ups</div>
                            <div className="dh-muted">Last 14 days · {fmt(signups14)} total</div>
                        </div>
                        <div className="dh-split">
                            <span><i className="dot-violet" />Exam {fmt(stats?.users.exam)}</span>
                            <span><i className="dot-teal" />Skills {fmt(stats?.users.skills)}</span>
                        </div>
                    </div>
                    <div className="ppa-card-body">
                        {stats ? (
                            <div className="dh-bars" role="img" aria-label="Sign-ups per day for the last 14 days">
                                {stats.signups.map(d => {
                                    const day = new Date(d.date + "T00:00:00");
                                    return (
                                        <div key={d.date} className="dh-bar" title={`${day.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}: ${d.count}`}>
                                            <span className="dh-bar-val">{d.count || ""}</span>
                                            <i style={{ height: `${Math.max(3, (d.count / max) * 100)}%` }} className={d.count ? "" : "zero"} />
                                            <span className="dh-bar-day">{day.getDate()}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : <div className="ppa-skel" style={{ height: 180 }} />}
                    </div>
                </section>

                <section className="ppa-card">
                    <div className="ppa-card-head"><div className="ppa-card-title">Activity</div><div className="dh-muted">All time</div></div>
                    <ul className="dh-activity">
                        {activity.map(a => (
                            <li key={a.label}><span>{a.label}</span><b>{stats ? fmt(a.value) : "–"}</b></li>
                        ))}
                        <li><span>Profiles with class filled</span><b>{stats ? `${fmt(stats.users.withClass)} / ${fmt(stats.users.total)}` : "–"}</b></li>
                    </ul>
                </section>
            </div>

            <div className="dh-grid">
                <section className="ppa-card">
                    <div className="ppa-card-head">
                        <div className="ppa-card-title">Recent sign-ups</div>
                        <Link to="/users" className="dh-link">All users →</Link>
                    </div>
                    {!stats ? <div className="p-4 flex flex-col gap-3">{[0, 1, 2].map(i => <div key={i} className="ppa-skel" style={{ height: 44 }} />)}</div> : stats.recentUsers.length === 0 ? (
                        <div className="ppa-empty"><div className="ppa-empty-title">No users yet</div></div>
                    ) : (
                        <ul className="dh-users">
                            {stats.recentUsers.map(u => {
                                const name = [u.firstName, u.lastName].filter(Boolean).join(" ") || "Unnamed";
                                return (
                                    <li key={u._id}>
                                        <span className="dh-avatar">{(name[0] || "?").toUpperCase()}</span>
                                        <div className="dh-user-main">
                                            <div className="dh-user-name">{name}</div>
                                            <div className="dh-muted">{[u.mobileNo || u.email, u.currentClass, u.city].filter(Boolean).join(" · ") || "—"}</div>
                                        </div>
                                        <div className="dh-user-side">
                                            <span className={`ppa-badge ppa-badge-plain ${u.examType === "skills" ? "ppa-badge-green" : "ppa-badge-violet"}`}>{u.examType === "skills" ? "Skills" : "Exam"}</span>
                                            <span className="dh-muted">{ago(u.createdAt)}</span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </section>

                <section className="ppa-card">
                    <div className="ppa-card-head"><div className="ppa-card-title">Quick actions</div></div>
                    <div className="dh-quick">
                        {quick.map(q => (
                            <Link key={q.to} to={q.to} className="dh-quick-item"><span><Icon name={q.icon} /></span>{q.label}<Icon name="chevron" size={16} className="dh-quick-go" /></Link>
                        ))}
                        <a href="https://pragati.panchalsamaj.online" target="_blank" rel="noopener noreferrer" className="dh-quick-item"><span><Icon name="external" /></span>Open student website<Icon name="chevron" size={16} className="dh-quick-go" /></a>
                    </div>
                </section>
            </div>
        </div>
    );
}
