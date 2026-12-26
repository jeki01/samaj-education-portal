import type { statusCountI } from "../../hook/useQATest";
import "./info-bottom-bar.css";

export default function InfoBottomBar({ statusCount }: InfoBottomBarProp) {
    return (
        <div className="tp-legend">
            <div className="tp-legend-item"><span className="tp-dot tp-dot-done">{statusCount.attempted}</span>Attempted</div>
            <div className="tp-legend-item"><span className="tp-dot tp-dot-marked">{statusCount.marked}</span>Marked for later</div>
            <div className="tp-legend-item"><span className="tp-dot tp-dot-none">{statusCount.notAttempted}</span>Not attempted</div>
        </div>
    )
}

interface InfoBottomBarProp {
    statusCount: statusCountI
}
