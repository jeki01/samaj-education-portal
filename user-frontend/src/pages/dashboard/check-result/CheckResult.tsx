import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import "./check-result.css";
import QuesLists from "./components/QuesLists";
import ScoreDetails from "./components/ScoreDetails";
import UseCheckResult from "./hook/useCheckResult";

export type ReviewFilter = "all" | "Correct" | "Wrong" | "Not Attempted";

export default function CheckResult() {
    const { resultDetailsData, questionRefs, scrollToQuestion, slug } = UseCheckResult();
    const [searchParams] = useSearchParams();
    const type = searchParams.get("type");
    const [filter, setFilter] = useState<ReviewFilter>("all");
    const list = useMemo(() => resultDetailsData?.data || [], [resultDetailsData]);

    const exitUrl = type === "complimentary" ? `/complimentary/${slug?.courseId}` : slug?.courseId === "competition" ? `/competitions` : `/my-learning/${slug?.courseId}`;

    return (
        <div className="cr-page">
            <header className="cr-header">
                <div className="cr-header-inner">
                    <Link to="/home"><img src="/brand-logo-wide.png" alt="Panchal Pragati" className="cr-logo" /></Link>
                    <div className="cr-header-title">Answer review</div>
                    <Link to={exitUrl} className="cr-exit">Exit</Link>
                </div>
            </header>
            <div className="cr-layout">
                <aside className="cr-side">
                    <ScoreDetails
                        percentage={resultDetailsData?.percentage}
                        correct={resultDetailsData?.totalCorrect}
                        incorrect={resultDetailsData?.totalWrong}
                        notAttempted={resultDetailsData?.totalNotAttempted}
                        quesList={list}
                        scrollToQuestion={(i) => { setFilter("all"); setTimeout(() => scrollToQuestion(i), 0); }}
                        filter={filter}
                        setFilter={setFilter}
                    />
                </aside>
                <main className="cr-main">
                    <QuesLists data={list} filter={filter} ref={questionRefs} />
                    <Link to={exitUrl} className="cr-exit-bottom">Back to course</Link>
                </main>
            </div>
        </div>
    )
}
