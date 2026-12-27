import { mediaUrl } from "@/helper/global.helper";
import ConfirmModal from "@/ui/admin/ConfirmModal";
import Icon from "@/ui/admin/Icon";
import PageHeader from "@/ui/admin/PageHeader";
import { EmptyState, TableSkeleton } from "@/ui/admin/States";
import { useDisclosure } from "@heroui/react";
import "../list-pages.css";
import CreateBundleModal from "./CreateBundleModal";
import useSkill from "./hook/useSkill";

export default function SkillBundleList() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { skillBundleList, loading, formik, courseList, isOpenC, onOpenC, onOpenChangeC, handleEditBundle, handleDeleteBundleItem } = useSkill();
  const newBtn = <button type="button" className="ppa-btn ppa-btn-primary" onClick={() => onOpenC()}><Icon name="plus" size={16} />New bundle</button>;

  return (
    <>
      <PageHeader title="Skill bundles" sub="Group skill courses into a bundle that students can enroll in." actions={newBtn} />
      <div className="ppa-card">
        {loading ? <TableSkeleton rows={3} /> : skillBundleList.length === 0 ? (
          <EmptyState icon="package" title="No bundles yet" sub="Create a bundle and add skill courses to it." action={newBtn} />
        ) : (
          <div className="ppa-table-wrap">
            <table className="ppa-table">
              <thead>
                <tr>
                  <th className="num">#</th>
                  <th>Bundle</th>
                  <th className="c">Price</th>
                  <th className="c">Courses</th>
                  <th className="c">Total time</th>
                  <th className="r">Actions</th>
                </tr>
              </thead>
              <tbody>
                {skillBundleList.map((item, idx) => (
                  <tr key={item?._id || idx}>
                    <td className="num">{idx + 1}</td>
                    <td className="ppa-td-main" data-label="Bundle">
                      <div className="gcl-course">
                        {item?.BundleImages ? <img src={mediaUrl(item.BundleImages)} alt="" className="gcl-thumb" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} /> : <span className="gcl-thumb gcl-thumb-ph"><Icon name="package" size={16} /></span>}
                        <div className="min-w-0">
                          <div className="ppa-cell-title">{item?.BundleName || "Untitled bundle"}</div>
                          {item?.tagline && <div className="ppa-cell-sub">{item.tagline}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="c" data-label="Price">{Number(item?.price) > 0 ? `₹${item.price}` : <span className="ppa-badge ppa-badge-plain ppa-badge-green">Free</span>}</td>
                    <td className="c" data-label="Courses"><span className="gcl-count">{item?.SkillCourseId?.length || 0}</span></td>
                    <td className="c" data-label="Total time">{item?.TimeInHours || "—"}</td>
                    <td className="r ppa-td-actions">
                      <div className="ppa-actions">
                        <button type="button" className="ppa-icon-btn" title="Edit" onClick={() => handleEditBundle(item?._id)}><Icon name="edit" size={17} /></button>
                        <button type="button" className="ppa-icon-btn danger" title="Delete" onClick={() => { formik.setFieldValue("id", item?._id); onOpen(); }}><Icon name="trash" size={17} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <ConfirmModal isOpen={isOpen} onOpenChange={onOpenChange} title="Delete this bundle?"
        message="Students who enrolled will lose access to the bundle's courses." onConfirm={handleDeleteBundleItem} onClose={() => formik.setFieldValue("id", "")} />
      <CreateBundleModal isOpen={isOpenC} onOpenChange={onOpenChangeC} formik={formik} courseList={courseList} />
    </>
  );
}
