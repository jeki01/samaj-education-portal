import type { currentSelectedTestI, scheduleListI } from "../hook/useCompetition";
import NoData from "./NoData";
import { formatDateIntoReadable, formatMinutesIntoReadable, formatNumber, formatTimeIntoReadable, isTimeIsPassed } from "@/helper/global.helper";
import BuyCompetitionTestModal from "./BuyCompetitionTestModal";
import { Button, useDisclosure } from "@heroui/react";
import { useNavigate, useSearchParams } from "react-router";
import { useEffect, useState } from "react";

function useCountdown(scheduleDate: string, scheduleTime: string) {
    const [remaining, setRemaining] = useState("");
    useEffect(() => {
        function calc() {
            const parts = scheduleDate.split("-");
            if (parts.length !== 3) return setRemaining("");
            const isoDate = `${parts[2]}-${parts[1]}-${parts[0]}T${scheduleTime}+05:30`;
            const diff = new Date(isoDate).getTime() - Date.now();
            if (diff <= 0) return setRemaining("");
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            if (d > 0) setRemaining(`${d}d ${h}h ${m}m`);
            else setRemaining(`${h.toString().padStart(2,"0")}:${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`);
        }
        calc();
        const id = setInterval(calc, 1000);
        return () => clearInterval(id);
    }, [scheduleDate, scheduleTime]);
    return remaining;
}

function CountdownBadge({ scheduleDate, scheduleTime }: { scheduleDate: string; scheduleTime: string }) {
    const remaining = useCountdown(scheduleDate, scheduleTime);
    if (!remaining) return null;
    return (
        <div className="cp-countdown">
            <span>⏳</span><span>Starts in {remaining}</span>
        </div>
    );
}

export default function ScheduleList({ scheduleListData, handleSetCurrTestDetails, currentSelectedTest, handleEnrollNow, walletBalance }: ScheduleListProps) {
    const { isOpen, onOpenChange, onClose, onOpen } = useDisclosure();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const upcoming = scheduleListData.filter(i => !(i.completed));

    useEffect(() => {
        const testId = searchParams.get("testId");
        if (testId && scheduleListData.some(i => i._id === testId && i.purchased === false)) {
            const selectedTest = scheduleListData.find(i => i._id === testId);
            handleSetCurrTestDetails({
                id: selectedTest?._id || "-",
                testName: selectedTest?.examName || "-",
                testPrice: selectedTest?.examPrice || "-"
            })
            onOpen();
        }
    }, [scheduleListData, searchParams]);

    return (
        <>
            {
                upcoming.length > 0 ? (
                    <div className="cp-grid">
                        {upcoming.map((item, i) => {
                            const ended = (item as any)?.isPaused || (item as any)?.isEnded;
                            const passed = isTimeIsPassed(item?.scheduleDate, item?.scheduleTime);
                            const price = Number(item?.examPrice);
                            return (
                                <article className="cp-card" key={item?._id || i}>
                                    <div className="cp-card-top">
                                        <div className="cp-card-date">
                                            <span className="cp-card-date-label">{formatDateIntoReadable(item?.scheduleDate) || "-"}</span>
                                            <span className="cp-card-date-time">{formatTimeIntoReadable(item?.scheduleTime) || "-"}</span>
                                        </div>
                                        {item?.purchased
                                            ? <span className="cp-pill cp-pill-green">✓ Enrolled</span>
                                            : <span className="cp-pill">{price ? `₹${formatNumber(price)}` : "Free"}</span>}
                                    </div>
                                    <h3 className="cp-card-title" title={item?.examName}>{item?.examName || "-"}</h3>
                                    <div className="cp-card-meta">
                                        <span>⏱ {formatMinutesIntoReadable(item.totalExamTime) || "-"}</span>
                                        {item?.marksPerQuestion && <span>✅ +{item.marksPerQuestion} / question</span>}
                                        {Number(item?.negativeMarkings) > 0 && <span>➖ -{item.negativeMarkings} negative</span>}
                                    </div>
                                    <div className="cp-card-foot">
                                        {ended ? (
                                            <span className="cp-pill cp-pill-red">Exam ended</span>
                                        ) : (item as any)?.isUpcoming ? (
                                            <CountdownBadge scheduleDate={item.scheduleDate} scheduleTime={item.scheduleTime} />
                                        ) : item?.purchased ? (
                                            <Button
                                                isDisabled={passed}
                                                className="cp-btn"
                                                onPress={() => navigate(`/my-learning-test/competition/${item?._id}?id=${item?.testSeriesId}`)}
                                            >
                                                {passed ? `Opens at ${formatTimeIntoReadable(item?.scheduleTime) || "-"}` : "Start test →"}
                                            </Button>
                                        ) : (
                                            <button className="cp-btn" onClick={() => {
                                                handleSetCurrTestDetails({
                                                    id: item?._id || "-",
                                                    testName: item?.examName || "-",
                                                    testPrice: item?.examPrice || "-"
                                                })
                                                onOpen()
                                            }}>
                                                Enroll now
                                            </button>
                                        )}
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                ) : (
                    <NoData icon="🗓️" title="No competitions scheduled" subtitle="New competitions will appear here. Check back soon!" />
                )
            }

            <BuyCompetitionTestModal
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                onClose={onClose}
                currentSelectedTest={currentSelectedTest}
                handleEnrollNow={handleEnrollNow}
                walletBalance={walletBalance}
            />
        </>
    )
}


interface ScheduleListProps {
    scheduleListData: scheduleListI[];
    handleSetCurrTestDetails: (d: currentSelectedTestI) => void;
    currentSelectedTest: currentSelectedTestI | null;
    handleEnrollNow: (onClose: () => void) => void;
    walletBalance: number
}