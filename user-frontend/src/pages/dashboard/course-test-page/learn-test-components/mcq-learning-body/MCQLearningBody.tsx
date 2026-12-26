import SuccessCheckIcon from "@/svg/SuccessCheckIcon";
import "./mcq-learning-body.css";
import { type SaveAndNextQueAns_BodyData } from "@/services/my-learning.service";
import type { TopicQuestions } from "@/pages/dashboard/my-learning/learning.type";
import { useParams } from "react-router";
import type { LearningNamesI } from "../../hook/useQATest";

export default function MCQLearningBody({ QuizListData, QueCount, total, hanldeNext, hanldePrevious, hanldeMarkLater, selectedAnswer, setSelectedAnswer }: MCQLearningBodyProp) {
    const slug = useParams();
    const q = QuizListData[QueCount];
    const count = total || QuizListData.length;
    const isFirst = QueCount === 0;
    const isLast = count > 0 && QueCount >= count - 1;

    const options = [
        { sno: "A", option: q?.option1, answer: "option1", image: q?.option1Image },
        { sno: "B", option: q?.option2, answer: "option2", image: q?.option2Image },
        { sno: "C", option: q?.option3, answer: "option3", image: q?.option3Image },
        { sno: "D", option: q?.option4, answer: "option4", image: q?.option4Image },
        ...(q?.option5 || q?.option5Image ? [{ sno: "E", option: q?.option5, answer: "option5", image: q?.option5Image }] : []),
    ];

    const isChosen = (answer: string) =>
        selectedAnswer === answer || (selectedAnswer === null && q?.clientAnswer === answer);

    return (
        <>
            <section className="tp-card">
                <div className="tp-q-head">
                    <span className="tp-q-count">Question {QueCount + 1}<span> / {count || "-"}</span></span>
                    {q?.clientAnswer && <span className="tp-q-saved">Answer saved</span>}
                </div>
                <div className="tp-q-progress"><div style={{ width: `${count ? ((QueCount + 1) / count) * 100 : 0}%` }} /></div>

                <h2 className="tp-q-text">{q?.question || "-"}</h2>
                {q?.questionImage && <img src={q.questionImage} alt="question" className="tp-q-img" />}

                <div className="tp-options" role="radiogroup">
                    {options.map(({ option, answer, sno, image }) => {
                        const chosen = isChosen(answer);
                        return (
                            <button
                                type="button"
                                role="radio"
                                aria-checked={chosen}
                                key={answer}
                                className={`tp-option ${chosen ? "tp-option-on" : ""}`}
                                onClick={() => setSelectedAnswer(answer)}
                            >
                                <span className="tp-option-letter">{sno}</span>
                                <span className="tp-option-body">
                                    {option && <span className="tp-option-text">{option}</span>}
                                    {image && <img src={image} alt={`option ${sno}`} className="tp-option-img" />}
                                    {!option && !image && <span className="tp-option-text">-</span>}
                                </span>
                                <span className="tp-option-check">{chosen && <SuccessCheckIcon />}</span>
                            </button>
                        )
                    })}
                </div>
            </section>

            {/* Action Bar */}
            <div className="tp-actions">
                <button
                    className="tp-btn tp-btn-ghost"
                    disabled={isFirst}
                    onClick={() => {
                        hanldePrevious();
                        setSelectedAnswer(null);
                    }}
                >‹ Prev</button>
                <button
                    className="tp-btn tp-btn-outline"
                    onClick={() => {
                        hanldeMarkLater();
                        setSelectedAnswer(null);
                    }}
                >Mark for later</button>
                <button
                    disabled={selectedAnswer === null}
                    className="tp-btn tp-btn-primary"
                    onClick={() => {
                        if (selectedAnswer && slug?.courseId && slug?.topicId) {
                            hanldeNext({
                                courseId: slug?.courseId,
                                testSeriesId: slug?.topicId,
                                questionId: q?._id,
                                selectedAnswer: selectedAnswer
                            }, selectedAnswer, QueCount)
                        }
                        setSelectedAnswer(null)
                    }}
                >{isLast ? "Save" : "Save & Next ›"}</button>
            </div>
        </>
    )
}

interface MCQLearningBodyProp {
    QuizListData: TopicQuestions[],
    hanldeNext: (data: SaveAndNextQueAns_BodyData, answer: string, idx: number | null) => void,
    QueCount: number,
    total?: number,
    hanldePrevious: () => void,
    hanldeMarkLater: () => void,
    selectedAnswer: null | string,
    setSelectedAnswer: React.Dispatch<React.SetStateAction<string | null>>,
    learningName: LearningNamesI,
}
