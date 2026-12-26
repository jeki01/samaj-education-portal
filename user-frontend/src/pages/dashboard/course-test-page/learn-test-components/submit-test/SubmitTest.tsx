import "./submit-test.css";
import SubmitTestBtn from "../submit-test-btn/SubmitTestBtn";
import type { FinalSubmitTest_BodyData } from "@/services/my-learning.service";
import { formatNumber } from "@/helper/global.helper";

export const paletteClass = (status: string, active: boolean) =>
    `tp-num ${status === "success" ? "tp-num-done" : status === "default" ? "" : "tp-num-marked"} ${active ? "tp-num-active" : ""}`;

export default function SubmitTest({ QueCountList, handleSubmitQuizz, handleSwitchQues, QueProgress, current }: SubmitTestProp) {
    return (
        <div className="tp-palette">
            <div className="tp-palette-head">
                <div className="tp-palette-title">Questions</div>
                <div className="tp-palette-total">{QueCountList.length || 0}</div>
            </div>
            <div className="tp-palette-progress">
                <div className="tp-q-progress"><div style={{ width: `${QueProgress || 0}%` }} /></div>
                <span>{formatNumber(QueProgress)}% completed</span>
            </div>
            <div className="tp-palette-grid">
                {QueCountList.map(({ status }, i) => (
                    <button
                        type="button"
                        key={i}
                        onClick={() => handleSwitchQues(i)}
                        className={paletteClass(status, current === i)}
                    >{i + 1}</button>
                ))}
            </div>
            <div className="tp-palette-key">
                <span><i className="tp-num-done" />Attempted</span>
                <span><i className="tp-num-marked" />Marked</span>
                <span><i />Not visited</span>
            </div>
            <SubmitTestBtn
                QueProgress={QueProgress}
                handleSubmitQuizz={handleSubmitQuizz}
            />
        </div>
    )
}

interface SubmitTestProp {
    QueCountList: { id: string, status: string }[],
    handleSubmitQuizz: (data: FinalSubmitTest_BodyData) => void,
    allScore?: 0,
    handleSwitchQues: (i: number) => void,
    QueProgress: number,
    current?: number
}
