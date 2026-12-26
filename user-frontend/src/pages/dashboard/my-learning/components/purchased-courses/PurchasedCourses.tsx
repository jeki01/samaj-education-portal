import UseSelectExam from "@/pages/select-exam/useSelectExam";
import "./purchased-courses.css";
import { Select, SelectItem } from "@heroui/react";
import MultiSelectTickIcon from "@/svg/MultiSelectTickIcon";
import { Link } from "react-router";
import { useState } from "react";
import { CardSkeleton } from "@/ui/skeleton/Skeleton";
import CourseCard from "@/pages/dashboard/my-learning-course/components/course-card/CourseCard";
import UsePurchasedCourse from "../../hook/usePurchasedCourse";
export default function PurchasedCourses() {
    const { ExamListData, handleSelectionChange, handleSubCategory, SubCategoryList, selectedKeys: selectedCategory, dataFilter, handleSubCategoryChange, selectedSubCatKeys, handleFilterChange, selectedFilterKeys, handleByDateRangeChange, handleByStatusChange, selectedByStatusKeys, selectedByDateRangeKeys } = UseSelectExam();
    const { purchasedCourseList, handleGetPurchased, loading } = UsePurchasedCourse();
    const [showFilters, setShowFilters] = useState(false);
    const activeFilters = [selectedByStatusKeys, selectedFilterKeys, selectedByDateRangeKeys, selectedCategory, selectedSubCatKeys]
        .filter(k => k && String(k) !== "all").length;
    return (
        <>
            <div className="course-list-base">
                {/* head */}
                <div className="ml-head">
                    <div>
                        <div className="course-list-title">My Learning</div>
                        <div className="course-list-subtitle">{loading ? "\u00a0" : `${purchasedCourseList.length} course${purchasedCourseList.length === 1 ? "" : "s"}`}</div>
                    </div>
                    <button type="button" className={`ml-filter-toggle ${showFilters ? "on" : ""}`} onClick={() => setShowFilters(v => !v)} aria-expanded={showFilters}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
                        Filters{activeFilters > 0 && <span className="ml-filter-badge">{activeFilters}</span>}
                    </button>
                </div>
                <div className={`ml-filters ${showFilters ? "open" : ""}`}>
                    <div className="ml-filters-grid">
                        <Select
                            label="Status"
                            aria-label="select-exam"
                            placeholder="Select"
                            selectionMode="single"
                            classNames={{
                                trigger: "bg-white ml-select-trigger !outline-none border border-[#E7EAE9]",
                                base: "ml-select !outline-none",
                                listbox: "select-listbox",
                                listboxWrapper: "my-learning-select-listbox-wrapper",
                            }}
                            // isOpen={true}
                            disableAnimation={true}
                            defaultSelectedKeys={["all"]}
                        >
                            {dataFilter.filter(item => ["all", "notstarted", "progress", "complete"].includes(item?.id)).map((item) => (
                                <SelectItem
                                    key={item.id}
                                    selectedIcon={
                                        <div className="w-4 h-4 opacity-0 group-data-[selected=true]:opacity-100">
                                            <MultiSelectTickIcon />
                                        </div>
                                    }
                                    onClick={() => {
                                        handleByStatusChange(item?.id)
                                        handleGetPurchased(selectedCategory, selectedSubCatKeys, selectedFilterKeys, item?.id, selectedByDateRangeKeys)
                                    }}
                                >
                                    {item?.label}
                                </SelectItem>
                            ))}
                        </Select>
                        <Select
                            label="Date"
                            aria-label="select-exam"
                            placeholder="Select"
                            selectionMode="single"
                            classNames={{
                                trigger: "bg-white ml-select-trigger !outline-none border border-[#E7EAE9]",
                                base: "ml-select !outline-none",
                                listbox: "select-listbox",
                                listboxWrapper: "my-learning-select-listbox-wrapper",
                            }}
                            // isOpen={true}
                            disableAnimation={true}
                            defaultSelectedKeys={["all"]}
                        >
                            {dataFilter.filter(item => ["all", "latest", "oldest"].includes(item?.id)).map((item) => (
                                <SelectItem
                                    key={item.id}
                                    selectedIcon={
                                        <div className="w-4 h-4 opacity-0 group-data-[selected=true]:opacity-100">
                                            <MultiSelectTickIcon />
                                        </div>
                                    }
                                    onClick={() => {
                                        handleFilterChange(item?.id)
                                        handleGetPurchased(selectedCategory, selectedSubCatKeys, item?.id, selectedByStatusKeys, selectedByDateRangeKeys)
                                    }}
                                >
                                    {item?.label}
                                </SelectItem>
                            ))}
                        </Select>
                        <Select
                            label="Progress"
                            aria-label="select-exam"
                            placeholder="Select"
                            selectionMode="single"
                            classNames={{
                                trigger: "bg-white ml-select-trigger !outline-none border border-[#E7EAE9]",
                                base: "ml-select !outline-none",
                                listbox: "select-listbox",
                                listboxWrapper: "my-learning-select-listbox-wrapper",
                            }}
                            // isOpen={true}
                            disableAnimation={true}
                            defaultSelectedKeys={["all"]}
                        >
                            {dataFilter.filter(item => ["all", "greater", "less"].includes(item?.id)).map((item) => (
                                <SelectItem
                                    key={item.id}
                                    selectedIcon={
                                        <div className="w-4 h-4 opacity-0 group-data-[selected=true]:opacity-100">
                                            <MultiSelectTickIcon />
                                        </div>
                                    }
                                    onClick={() => {
                                        handleByDateRangeChange(item?.id)
                                        handleGetPurchased(selectedCategory, selectedSubCatKeys, selectedFilterKeys, selectedByStatusKeys, item?.id)
                                    }}
                                >
                                    {item?.label}
                                </SelectItem>
                            ))}
                        </Select>
                        <Select
                            label="Category"
                            aria-label="select-exam"
                            placeholder="Select"
                            selectionMode="single"
                            classNames={{
                                trigger: "bg-white ml-select-trigger !outline-none border border-[#E7EAE9]",
                                base: "ml-select !outline-none",
                                listbox: "select-listbox",
                            }}
                            // isOpen={true}
                            disableAnimation={true}
                            defaultSelectedKeys={["all"]}
                        >
                            {ExamListData.map((item) => (
                                <SelectItem
                                    key={item.id}
                                    selectedIcon={
                                        <div className="w-4 h-4 opacity-0 group-data-[selected=true]:opacity-100">
                                            <MultiSelectTickIcon />
                                        </div>
                                    }
                                    onClick={() => {
                                        handleSelectionChange(item?.id)
                                        handleSubCategory(item?.id)
                                        if (item?.id === "all") {
                                            handleGetPurchased(item?.id, undefined, selectedFilterKeys, selectedByStatusKeys, selectedByDateRangeKeys)
                                        } else {
                                            handleGetPurchased(item?.id, selectedSubCatKeys, selectedFilterKeys, selectedByStatusKeys, selectedByDateRangeKeys)
                                        }
                                    }}
                                >
                                    {item?.label}
                                </SelectItem>
                            ))}
                        </Select>
                        <Select
                            label="Sub-category"
                            aria-label="select-exam-sub-category"
                            placeholder="Select"
                            selectionMode="single"
                            classNames={{
                                trigger: "bg-white ml-select-trigger !outline-none border border-[#E7EAE9]",
                                base: "ml-select !outline-none",
                                listbox: "select-listbox",
                            }}
                            // isOpen={true}
                            disableAnimation={true}
                            defaultSelectedKeys={["all"]}
                        >
                            {SubCategoryList.map((item) => (
                                <SelectItem
                                    key={item.id}
                                    selectedIcon={
                                        <div className="w-4 h-4 opacity-0 group-data-[selected=true]:opacity-100">
                                            <MultiSelectTickIcon />
                                        </div>
                                    }
                                    onClick={() => {
                                        handleSubCategoryChange(item?.id)
                                        handleGetPurchased(selectedCategory, item?.id, selectedFilterKeys, selectedByStatusKeys, selectedByDateRangeKeys)
                                    }}
                                >
                                    {item?.label}
                                </SelectItem>
                            ))}
                        </Select>
                    </div>
                </div>
                {/* list */}
                <div className="my-learn-list-box">
                    {/* remove later */}
                    {/* <Link to={"/my-learning/123"}>Dummy Link</Link> */}
                    {loading && <CardSkeleton count={4} />}
                    {!loading && purchasedCourseList.length === 0 && (
                        <div className="ml-empty">
                            <div className="ml-empty-icon">📚</div>
                            <div className="ml-empty-title">No courses found</div>
                            <div className="ml-empty-sub">Try changing the filters, or enroll in a course from Home.</div>
                            <Link to="/home" className="ml-empty-btn">Browse courses</Link>
                        </div>
                    )}
                    {
                        purchasedCourseList.length > 0 && purchasedCourseList.map((course, i) => {
                            return <Link to={`/my-learning/${course?._id}`} key={i} className="learning-course-card-base">
                                <CourseCard
                                    name={course?.courseName}
                                    validity={course?.courseValidity}
                                    subjectType={course?.subject?.name}
                                    coursePercentage={course?.overallProgress}
                                    courseImage={course?.courseImages}
                                />
                            </Link>
                        })
                    }
                </div>
            </div>
        </>
    )
}
