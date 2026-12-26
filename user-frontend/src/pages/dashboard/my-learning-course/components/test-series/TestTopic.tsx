import { Link } from "react-router";
import SuccessCircularCheckIcon from "@/svg/SuccessCircularCheckIcon";
import { formatDDMMYYYY, secIntoReadableTime } from "@/helper/global.helper";
import type { TestSeriesI } from "@/pages/dashboard/my-learning/learning.type";
import type { TestHistoryResultDetails } from "../../hook/useTestHistory";
import { handlePercentageStatus } from "@/helper/testSeries.helper";
import "./test-series.css";

export default function TestTopic({ testTime, courseId, topic, currIndex, handleGetTestHistory, testHistory, toggleHistory, currentIndex }: TestTopicProps) {

    return (
        <>
            <div className="mlc-test">
                <div className="mlc-test-row">
                    <div className="mlc-test-num">{String(currIndex + 1).padStart(2, "0")}</div>
                    <div className="min-w-0 flex-1">
                        <div className="mlc-test-name" title={topic?.topicName}>{topic?.topicName}</div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                            <span>📝 {topic?.topicQuestions.length} questions</span>
                            <span>⏱ {secIntoReadableTime(testTime * 60)}</span>
                            {topic?.percentage !== null && topic?.percentage !== undefined && (
                                <span className={`mlc-score ${handlePercentageStatus(topic.percentage)}`}>Best {topic.percentage}%</span>
                            )}
                        </div>
                    </div>
                    <div className="mlc-test-actions">
                        <Link to={`/my-learning-test/${courseId}/${topic?._id}`} className={`mlc-test-btn ${topic?.percentage !== null ? "mlc-test-btn-outline" : ""}`}>
                            {topic?.percentage !== null ? "Retake" : "Start test"}
                        </Link>
                        {topic?.percentage !== null && (
                            <button
                                type="button"
                                className="mlc-history-btn"
                                onClick={() => {
                                    toggleHistory(currentIndex === currIndex ? null : currIndex)
                                    if (currentIndex !== currIndex) handleGetTestHistory(topic?._id)
                                }}
                            >
                                {currentIndex === currIndex ? "Hide history" : "History"}
                            </button>
                        )}
                    </div>
                </div>
                {/* table */}
                {
                    currentIndex === currIndex &&
                    <div className="test-series-table mlc-history">
                        <div className="tbody-wrapper overflow-x-auto">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Time</th>
                                        <th>Score</th>
                                        <th className="percentage-head-cell">Percentage</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {testHistory.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item?.createdAt && formatDDMMYYYY(item?.createdAt)}</td>
                                            <td>{`${secIntoReadableTime(item?.testTakeTime)}`}</td>
                                            <td className="score-val-cell"><SuccessCircularCheckIcon /> <span className="ml-1 flex items-center">{item.correct} </span> /{item.totalQuestions}</td>
                                            <td className="percentage-cell">
                                                <span className={`percentage-status ${handlePercentageStatus(item.percentage)}`}>
                                                    Score {item.percentage}%
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                }
            </div>
        </>
    )
}

interface TestTopicProps {
    testTime: number,
    courseId: string,
    topic: TestSeriesI,
    currIndex: number,
    handleGetTestHistory: (topicId: string) => Promise<void>,
    toggleHistory: (currIndex: number | null) => void,
    currentIndex: number | null,
    testHistory: TestHistoryResultDetails[]
}