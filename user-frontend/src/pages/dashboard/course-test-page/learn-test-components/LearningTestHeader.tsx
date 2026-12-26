import CountdownIcon from "@/svg/CountdownIcon";
import Countdown from "./Countdown";
import type { LearningNamesI } from "../hook/useQATest";

export default function LearningTestHeader({ countdownTime, setTimeTakenByUser, setTestTimeLeftInSec, learningName }: LearningTestHeaderProp) {
    return (
        <header className="tp-header">
            <div className="tp-header-inner">
                <img src="/brand-logo-wide.png" alt="Panchal Pragati" className="tp-logo" />
                <div className="tp-header-title">
                    <div className="tp-header-course">{learningName?.courseName}</div>
                    <div className="tp-header-topic">{learningName?.topicName}</div>
                </div>
                {
                    !isNaN(countdownTime) &&
                    <div className="tp-timer" aria-label="Time remaining">
                        <CountdownIcon />
                        <span className="tp-timer-label">Time left</span>
                        <span className="tp-timer-val">
                            {countdownTime &&
                                <Countdown
                                    initialSeconds={countdownTime}
                                    setTimeTakenByUser={setTimeTakenByUser}
                                    setTestTimeLeftInSec={setTestTimeLeftInSec}
                                />
                            }
                        </span>
                    </div>
                }
            </div>
        </header>
    )
}

interface LearningTestHeaderProp {
    countdownTime: number,
    setTimeTakenByUser: React.Dispatch<React.SetStateAction<number>>,
    setTestTimeLeftInSec: React.Dispatch<React.SetStateAction<number | null>>,
    learningName?: LearningNamesI,
}
