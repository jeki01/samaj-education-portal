import { useAccount } from "@/context/account/AccountContext";
import PersonalDetails from "./components/personal-details/PersonalDetails";
import PlatformDetails from "./components/platform-details/PlatformDetails";
import ReferEarn from "./components/refer-earn/ReferEarn";
import UseTransactionHistory from "./components/tansaction-history/hook/useTransactionHistory";
import TansactionHistory from "./components/tansaction-history/TansactionHistory";
import UseProfileDetails from "./hooks/useProfileDetails";
import "./profile.css";
import SkillTransactionTable from "./SkillTransactionTable";
import { FEATURES } from "@/config/features";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import ProfileHeader from "./components/profile-header/ProfileHeader";
import StudentDetails from "./components/student-details/StudentDetails";

export default function Profile() {
  const { ProfileDetailsData, getProfileDetails } = UseProfileDetails();
  const { tnxList } = UseTransactionHistory();
  const { accountMode } = useAccount();
  const [searchParams, setSearchParams] = useSearchParams();
  const [editStudent, setEditStudent] = useState(false);
  const studentRef = useRef<HTMLDivElement>(null);

  function openStudentDetails() {
    setEditStudent(true);
    setTimeout(() => studentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  // Coming from the "complete your profile" popup: open the details form straight away.
  useEffect(() => {
    if (searchParams.get("complete") === "1") {
      openStudentDetails();
      searchParams.delete("complete");
      setSearchParams(searchParams, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="profile-page">
        <div className="course-list-head" style={{ marginBottom: 12 }}><div><div className="course-list-title">My Profile</div><div className="course-list-subtitle">Manage your account and student details</div></div></div>
        <ProfileHeader profile={ProfileDetailsData} onCompleteClick={openStudentDetails} />
        <div className="profile-card">
          <PersonalDetails
            ProfileDetailsData={ProfileDetailsData}
            getProfileDetails={getProfileDetails}
          />
        </div>
        <StudentDetails
          ref={studentRef}
          profile={ProfileDetailsData}
          getProfileDetails={getProfileDetails}
          startInEdit={editStudent}
        />
        <div className="profile-card">
          <PlatformDetails
            ProfileDetailsData={ProfileDetailsData}
          />
        </div>
        {
          accountMode === "exam" && FEATURES.referEarn &&
          <ReferEarn />
        }
        <div className="profile-card">
          {
            accountMode === "exam" ?
              <TansactionHistory tnxList={tnxList} />
              :
              <SkillTransactionTable />
          }
        </div>
      </div>
    </>
  )
}
