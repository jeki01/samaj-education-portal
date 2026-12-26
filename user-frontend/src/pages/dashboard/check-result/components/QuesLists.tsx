import { forwardRef } from "react";
import type { questionDetails } from "../hook/useCheckResult";
import type { ReviewFilter } from "../CheckResult";

interface QuesListsProp {
    data: questionDetails[];
    filter: ReviewFilter;
}

const LETTERS = ["A", "B", "C", "D", "E"];
const STATUS_LABEL: Record<string, string> = { Correct: "Correct", Wrong: "Wrong", "Not Attempted": "Skipped" };

const QuesLists = forwardRef<(HTMLDivElement | null)[], QuesListsProp>(({ data, filter }, ref) => {
    const visible = data.map((q, idx) => ({ q, idx })).filter(({ q }) => filter === "all" || q?.status === filter);

    if (data.length > 0 && visible.length === 0) {
        return <div className="cr-empty">No questions in this filter.</div>;
    }

    return (
        <div className="cr-list">
            {visible.map(({ q: ques, idx }) => {
                const statusKey = ques?.status === "Correct" ? "ok" : ques?.status === "Wrong" ? "bad" : "skip";
                return (
                    <article
                        key={idx}
                        ref={(el) => {
                            if (ref && typeof ref !== "function") {
                                (ref as React.RefObject<(HTMLDivElement | null)[]>).current[idx] = el as HTMLDivElement | null;
                            }
                        }}
                        className={`cr-q cr-q-${statusKey}`}
                    >
                        <div className="cr-q-head">
                            <span className="cr-q-no">Q{idx + 1}</span>
                            <span className={`cr-badge cr-badge-${statusKey}`}>{STATUS_LABEL[ques?.status] || ques?.status}</span>
                        </div>
                        <h3 className="cr-q-text">{ques?.question}</h3>
                        {ques?.questionImage && <img src={ques.questionImage} alt="question" className="cr-q-img" />}

                        <ul className="cr-opts">
                            {(ques?.options || []).map((opt, i) => {
                                const isCorrect = opt?.key === ques?.correctAnswer?.key;
                                const isSelected = opt?.key && opt?.key === ques?.selectedAnswer?.key;
                                const cls = isCorrect ? "correct" : isSelected ? "wrong" : "";
                                return (
                                    <li key={i} className={`cr-opt ${cls}`}>
                                        <span className="cr-opt-letter">{LETTERS[i] || i + 1}</span>
                                        <span className="cr-opt-body">
                                            {opt?.text && <span>{opt.text}</span>}
                                            {opt?.image && <img src={opt.image} alt={`option ${LETTERS[i]}`} className="cr-opt-img" />}
                                        </span>
                                        {isCorrect && <span className="cr-opt-tag ok">{isSelected ? "Your answer ✓" : "Correct answer"}</span>}
                                        {!isCorrect && isSelected && <span className="cr-opt-tag bad">Your answer ✗</span>}
                                    </li>
                                );
                            })}
                        </ul>
                    </article>
                );
            })}
        </div>
    );
});

QuesLists.displayName = "QuesLists";

export default QuesLists;
