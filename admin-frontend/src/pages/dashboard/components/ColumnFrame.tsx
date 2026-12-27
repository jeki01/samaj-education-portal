import Icon from "@/ui/admin/Icon";
import type { ColumnFrameIProp } from "../types/common.types";

export default function ColumnFrame({ title, handleAddNew, children, isAddBtn = true, base, bodyClass }: ColumnFrameIProp) {
    return (
        <div className={`ad-card w-full overflow-hidden ${base || ""}`}>
            <div className="ad-card-head">
                <h2 className="ad-card-title capitalize">{title}</h2>
                {isAddBtn === true && (
                    <button type="button" className="ad-btn ad-btn-ghost ad-btn-sm" onClick={handleAddNew}><Icon name="plus" size={14} />Add new</button>
                )}
            </div>
            <div className={`overflow-x-auto ${bodyClass || ""}`}>{children}</div>
        </div>
    );
}
