import { Link, useSearchParams } from "react-router";
import "./test-result.css";
import UseTestResult from "./hook/useTestResult";
import { ToastContainer } from "react-toastify";
import { formatNumber } from "@/helper/global.helper";
import { useEffect } from "react";

const n = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);

function verdict(p: number) {
    if (p >= 90) return { emoji: "🏆", title: "Outstanding!", sub: "You have mastered this chapter." };
    if (p >= 75) return { emoji: "🎉", title: "Great job!", sub: "A little more practice and you'll ace it." };
    if (p >= 50) return { emoji: "👍", title: "Good effort!", sub: "Review the wrong answers and try again." };
    return { emoji: "💪", title: "Keep practising!", sub: "Check the answers, revise and retake the test." };
}

export default function TestResult() {
    const { testResultDetails: r, slug } = UseTestResult();
    const [searchParams, setSearchParams] = useSearchParams();
    const type = searchParams.get("type");

    useEffect(() => {
        if (type && type !== "complimentary") {
            setSearchParams({ type: "complimentary" });
        }
    }, [type])

    const pct = Math.max(0, Math.min(100, n(r?.percentage)));
    const correct = n(r?.correct), wrong = n(r?.wrong), maxMark = n(r?.maximumMark), neg = n(r?.negativeMark);
    const skipped = r?.skipped != null ? n(r.skipped) : Math.max(0, n(r?.totalQuestions) - correct - wrong);
    const v = verdict(pct);
    const tone = pct >= 75 ? "green" : pct >= 40 ? "amber" : "red";
    const isCompetition = slug?.courseId === "competition";

    const checkUrl = `/check-result/${slug?.attemptId}/${slug?.courseId}/${slug?.topicId}${type === "complimentary" ? "?type=complimentary" : ""}`;
    const backUrl = type === "complimentary" ? `/complimentary/${slug?.courseId}` : isCompetition ? "/competitions" : `/my-learning/${slug?.courseId}`;

    return (
        <div className="tr-page">
            <header className="tr-header">
                <Link to="/home"><img src="/brand-logo-wide.png" alt="Panchal Pragati" className="tr-logo" /></Link>
            </header>

            <main className="tr-main">
                <section className="tr-card">
                    <div className="tr-hero">
                        <div className={`tr-ring tr-${tone}`} style={{ ["--p" as string]: `${pct}` }}>
                            <div className="tr-ring-inner">
                                <span className="tr-ring-val">{formatNumber(pct)}%</span>
                                <span className="tr-ring-label">Score</span>
                            </div>
                        </div>
                        <div className="tr-verdict">
                            <div className="tr-verdict-emoji">{v.emoji}</div>
                            <h1 className="tr-verdict-title">{v.title}</h1>
                            <p className="tr-verdict-sub">{v.sub}</p>
                            {r?.courseId?.courseName && <p className="tr-course">{r.courseId.courseName}</p>}
                        </div>
                    </div>

                    <div className="tr-stats">
                        <div className="tr-stat tr-stat-green"><span>{correct}</span>Correct</div>
                        <div className="tr-stat tr-stat-red"><span>{wrong}</span>Wrong</div>
                        <div className="tr-stat tr-stat-gray"><span>{skipped}</span>Skipped</div>
                        <div className="tr-stat tr-stat-violet"><span>{formatNumber(n(r?.totalScore))}<small>/{n(r?.totalMarks)}</small></span>Marks</div>
                    </div>

                    <details className="tr-calc">
                        <summary>How is my score calculated?</summary>
                        <ul>
                            <li>Correct: {correct} × {maxMark} = <b>{formatNumber(correct * maxMark)}</b> marks</li>
                            <li>Negative: {wrong} × {neg} = <b>−{formatNumber(wrong * neg)}</b> marks</li>
                            <li>Total: <b>{formatNumber(n(r?.totalScore))}</b> out of {n(r?.totalMarks)} = <b>{formatNumber(pct)}%</b></li>
                        </ul>
                    </details>
                </section>

                <div className="tr-actions">
                    <Link to={checkUrl} className="tr-btn tr-btn-primary">Review answers</Link>
                    {!isCompetition && <Link to={backUrl} className="tr-btn tr-btn-outline">Back to course</Link>}
                    <Link to="/home" className="tr-btn tr-btn-ghost">Home</Link>
                </div>
            </main>
            <ToastContainer />
        </div>
    )
}
