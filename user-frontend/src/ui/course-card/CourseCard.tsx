import CalenderGreyIcon from "@/svg/CalenderGreyIcon";
import "./course-card.css";
import CourseDetailsModal from "./CourseDetailsModal";
import type { CourseListData } from "@/pages/dashboard/home/hook/useHomeDetails";
import UseCourseCard from "./hook/useCourseCard";
import { formatNumber } from "@/helper/global.helper";

export default function CourseCard({ course, isWishlistCard, deleteCardFn, walletPrice, isRefer, courseImage }: CourseCardProp) {
    const {
        isOpen,
        onOpen,
        onOpenChange,
        discountPrice,
        onClose
    } = UseCourseCard(course);
    const isFree = !Number(course?.coursePrice);

    return (
        <>
            <div className="course-card-base">
                <div className="course-card-media">
                    <img src={courseImage ? courseImage : "/course-img-dummy.png"} alt="course-img" className="course-card-img" loading="lazy" />
                    {isFree && <span className="course-card-free">FREE</span>}
                </div>
                <div className="course-card-details">
                    <div className="course-card-title line-clamp-2" title={course?.courseName || "-"}>{course?.courseName || "-"}</div>
                    <div className="course-card-validity"><CalenderGreyIcon /> Validity {course?.courseValidity || 0} days </div>
                    <div className="flex items-center gap-x-2 justify-between">
                        <div className="course-card-pricing">
                            {isFree ? (
                                <span className="course-card-final-price">Free</span>
                            ) : (
                                <>
                                    <span className="course-card-final-price">₹{formatNumber(course?.coursePrice) || 0}</span>
                                    {Number(discountPrice) > Number(course?.coursePrice) && <span className="course-card-orignal-price">₹{formatNumber(discountPrice)}</span>}
                                </>
                            )}
                        </div>
                        {
                            course?.subject?.name &&
                            <span className="course-type line-clamp-1" title={course?.subject?.name}>{course?.subject?.name}</span>
                        }
                    </div>
                    <div className="flex items-center gap-x-2">
                        <button onClick={onOpen} type="button" className="course-card-buy-btn">{isFree ? "Enroll Free" : "Buy Now"}</button>
                        {
                            isWishlistCard &&
                            <button onClick={() => {
                                if (deleteCardFn) {
                                    deleteCardFn(course?._id)
                                }
                            }} type="button" className="course-card-remove-btn" aria-label="Remove from wishlist" title="Remove from wishlist">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></svg>
                            </button>
                        }
                    </div>
                </div>
            </div>

            <CourseDetailsModal
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                course={course}
                fixedDiscountPrice={discountPrice}
                walletPrice={walletPrice}
                isRefer={isRefer}
                onClose={onClose}
            />
        </>
    )
}

interface CourseCardProp {
    course: CourseListData,
    isWishlistCard?: boolean,
    deleteCardFn?: (i: string) => void,
    walletPrice: number,
    isRefer: boolean;
    courseImage: string;
}