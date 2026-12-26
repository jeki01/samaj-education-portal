import CalenderGreyIcon from "@/svg/CalenderGreyIcon";
import "./tansaction-history.css";
import { type TnxHistoryData } from "./hook/useTransactionHistory";
import { formatDDMMYYYY } from "@/helper/global.helper";
export default function TansactionHistory({ tnxList }: TransactionHistory) {

    return (
        <>
            <div className="txn-history-base">
                <div className="txn-history-title">Transaction History</div>
                <div className="mt-3 flex flex-col gap-3">
                    {
                        tnxList.length === 0 && (
                            <div className="rounded-xl border border-dashed border-purple-200 bg-purple-50/50 p-6 text-center text-sm text-gray-500">
                                Abhi koi transaction nahi hai
                            </div>
                        )
                    }
                    {
                        tnxList.length > 0 && tnxList.map((item, i) => {
                            const status = item?.status;
                            const statusCls = status === "COMPLETED" ? "bg-green-50 text-green-700 border-green-200"
                                : status === "FAILED" ? "bg-red-50 text-red-700 border-red-200"
                                    : "bg-yellow-50 text-yellow-700 border-yellow-200";
                            return <div className="txn-row" key={i}>
                                <div className="flex min-w-0 items-center gap-3">
                                    <img src="/dummy-tnx.png" alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-semibold text-gray-800" title={item?.courseId?.courseName || "-"}>{item?.courseId?.courseName || "-"}</div>
                                        <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500"><CalenderGreyIcon /> Validity {item?.courseId?.courseValidity || "-"} days</div>
                                    </div>
                                </div>
                                <div className="min-w-0">
                                    <div className="text-[11px] font-semibold uppercase tracking-wide text-purple-500">Order ID</div>
                                    <div className="truncate text-xs text-gray-600" title={item?.orderId || "-"}>{item?.orderId || "-"}</div>
                                </div>
                                <div className="flex items-center justify-between gap-3 sm:justify-end">
                                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusCls}`}>{status}</span>
                                    <span className="text-xs text-gray-500">{item?.createdAt && formatDDMMYYYY(item?.createdAt)}</span>
                                    <span className="text-base font-bold text-purple-700">{item?.courseId?.coursePrice ? `₹${item.courseId.coursePrice}` : "Free"}</span>
                                </div>
                            </div>
                        })
                    }
                </div>
            </div>
        </>
    )
}

interface TransactionHistory {
    tnxList: TnxHistoryData[]
}