import type { questionDetails } from "../hook/useCheckResult"
import type { ReviewFilter } from "../CheckResult";

export default function ScoreDetails({ percentage, correct, incorrect, notAttempted, quesList, scrollToQuestion, filter, setFilter }: ScoreDetailsProp) {
    const pct = Math.round(Number(percentage) || 0);
    const tone = pct >= 75 ? "green" : pct >= 40 ? "amber" : "red";
    const chips: { key: ReviewFilter, label: string, count: number }[] = [
        { key: "all", label: "All", count: quesList.length },
        { key: "Correct", label: "Correct", count: correct || 0 },
        { key: "Wrong", label: "Wrong", count: incorrect || 0 },
        { key: "Not Attempted", label: "Skipped", count: notAttempted || 0 },
    ];
    return (
        <div className="cr-summary">
            <div className="cr-summary-top">
                <div className={`cr-ring cr-${tone}`} style={{ ["--p" as string]: `${pct}` }}><span>{pct}%</span></div>
                <div>
                    <div className="cr-summary-title">Your score</div>
                    <div className="cr-summary-sub">{correct || 0} correct · {incorrect || 0} wrong · {notAttempted || 0} skipped</div>
                </div>
            </div>

            <div className="cr-filters">
                {chips.map(c => (
                    <button key={c.key} type="button" className={`cr-filter cr-filter-${c.key.replace(" ", "-")} ${filter === c.key ? "on" : ""}`} onClick={() => setFilter(c.key)}>
                        {c.label} <span>{c.count}</span>
                    </button>
                ))}
            </div>

            <div className="cr-palette">
                {quesList.map((ques, idx) => (
                    <button
                        type="button"
                        key={idx}
                        onClick={() => scrollToQuestion(idx + 1)}
                        className={`cr-num ${ques?.status === "Correct" ? "ok" : ques?.status === "Wrong" ? "bad" : ""}`}
                    >{idx + 1}</button>
                ))}
            </div>
        </div>
    )
}

interface ScoreDetailsProp {
    percentage: string,
    correct: number,
    incorrect: number,
    notAttempted: number,
    quesList: questionDetails[],
    scrollToQuestion: (questionNumber: number) => void,
    filter: ReviewFilter,
    setFilter: (f: ReviewFilter) => void,
}
