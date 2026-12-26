import type { scheduleListI } from "../hook/useCompetition";
import NoData from "./NoData";
import { formatDateIntoReadable, isDateIsPassed } from "@/helper/global.helper";
import { useNavigate } from "react-router";
import { Button } from "@heroui/react";

const tone = (p: number) => (p >= 75 ? "green" : p >= 40 ? "amber" : "red");

export default function CompletedList({ scheduleListData }: CompletedListProps) {
    const navigate = useNavigate();
    const done = scheduleListData.filter(i => i.completed);
    if (done.length === 0) {
        return <NoData icon="🎯" title="No completed competitions yet" subtitle="Once you finish a competition, your score will show up here." />;
    }
    return (
        <div className="cp-grid">
            {done.map((item, i) => {
                const pct = Math.round(Number(item?.percentage) || 0);
                const chatClosed = isDateIsPassed(item?.scheduleDate);
                return (
                    <article className="cp-card" key={item?._id || i}>
                        <div className="cp-card-top">
                            <div className="cp-card-date">
                                <span className="cp-card-date-label">{formatDateIntoReadable(item?.scheduleDate) || "-"}</span>
                                <span className="cp-card-date-time">Completed</span>
                            </div>
                            <div className={`cp-score cp-score-${tone(pct)}`} style={{ ["--p" as string]: `${pct}` }}>
                                <span>{pct}%</span>
                            </div>
                        </div>
                        <h3 className="cp-card-title" title={item?.examName}>{item?.examName || "-"}</h3>
                        <div className="cp-card-meta">
                            <span>✅ {item?.correct ?? 0} / {item?.totalQuestions ?? 0} correct</span>
                        </div>
                        <div className="cp-card-foot">
                            <Button
                                className="cp-btn cp-btn-outline"
                                onPress={() => navigate(`/competitions/chat/${item?._id}`)}
                                isDisabled={chatClosed}
                            >
                                {chatClosed ? "Chat closed" : "💬 Global Chat"}
                            </Button>
                        </div>
                    </article>
                )
            })}
        </div>
    )
}

interface CompletedListProps {
    scheduleListData: scheduleListI[];
}
