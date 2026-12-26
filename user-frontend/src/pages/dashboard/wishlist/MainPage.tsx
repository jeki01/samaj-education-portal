import CourseCard from "@/ui/course-card/CourseCard";
import { Link } from "react-router";
import UseWishlist from "./hook/useWishlist";
import "./wishlist.css";
import { CardSkeleton } from "@/ui/skeleton/Skeleton";

export default function MainPage() {
    const { courseListData, handleDeleteWishlist, walletPrice, isRefer, loading } = UseWishlist()
    // a wishlisted course may have been deleted by admin: skip those entries
    const items = (courseListData || []).filter(item => item?.courseId?._id);

    return (
        <div className="p-4">
            <div className="course-list-base">
                <div className="course-list-head">
                    <div>
                        <div className="course-list-title">Your Wishlist</div>
                        <div className="course-list-subtitle">{loading ? "\u00a0" : `${items.length} saved course${items.length === 1 ? "" : "s"}`}</div>
                    </div>
                </div>
                <div className="course-list-box">
                    {loading ? <CardSkeleton count={2} /> : items.length > 0 ? items.map((courseItem, i) => (
                        <CourseCard
                            key={courseItem?.courseId?._id || i}
                            course={courseItem.courseId}
                            isWishlistCard={true}
                            deleteCardFn={handleDeleteWishlist}
                            walletPrice={walletPrice}
                            isRefer={isRefer}
                            courseImage={courseItem?.courseId?.courseImages}
                        />
                    )) : (
                        <div className="course-empty-state">
                            <div className="course-empty-icon" style={{ animation: "none" }}>💜</div>
                            <div className="course-empty-title">Your wishlist is empty</div>
                            <div className="course-empty-subtitle">Tap the heart on any course to save it here.</div>
                            <Link to="/home" className="nf-btn">Browse courses</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
