import UseCompetition from "../hook/useCompetition";
import CompletedList from "./CompletedList";
import ScheduleList from "./ScheduleList";
import { RowSkeleton } from "@/ui/skeleton/Skeleton";

export default function CompetitionContent() {
    const { currentTab, setCurrentTab, scheduleListData, handleSetCurrTestDetails, currentSelectedTest, handleEnrollNow, walletBalance, loading } = UseCompetition();
    const scheduledCount = scheduleListData.filter(i => !i.completed).length;
    const completedCount = scheduleListData.filter(i => i.completed).length;

    return (
        <div className="cp-page">
            <section className="cp-hero">
                <div className="cp-hero-text">
                    <p className="cp-hero-eyebrow">🏆 Panchal Pragati Competitions</p>
                    <h1 className="cp-hero-title">Compete, Win &amp; Make Samaj Proud</h1>
                    <p className="cp-hero-sub">Take part in live scheduled tests, see where you stand and discuss in the global chat after the exam.</p>
                </div>
                <div className="cp-hero-trophy" aria-hidden="true">🏆</div>
            </section>

            <div className="cp-tabs" role="tablist">
                <button role="tab" aria-selected={currentTab === "scheduled"} className={`cp-tab ${currentTab === "scheduled" ? "cp-tab-on" : ""}`} onClick={() => setCurrentTab("scheduled")}>
                    Scheduled {!loading && <span className="cp-tab-count">{scheduledCount}</span>}
                </button>
                <button role="tab" aria-selected={currentTab === "completed"} className={`cp-tab ${currentTab === "completed" ? "cp-tab-on" : ""}`} onClick={() => setCurrentTab("completed")}>
                    Completed {!loading && <span className="cp-tab-count">{completedCount}</span>}
                </button>
            </div>

            {loading ? (
                <div className="cp-grid"><RowSkeleton count={3} /></div>
            ) :
                currentTab === "scheduled" ? (
                    <ScheduleList
                        scheduleListData={scheduleListData}
                        handleSetCurrTestDetails={handleSetCurrTestDetails}
                        currentSelectedTest={currentSelectedTest}
                        handleEnrollNow={handleEnrollNow}
                        walletBalance={walletBalance}
                    />
                ) : (
                    <CompletedList
                        scheduleListData={scheduleListData}
                    />
                )
            }
        </div>
    )
}
