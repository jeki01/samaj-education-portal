// import CheckListIcon from "@/svg/CheckListIcon";
// import GroupIcon from "@/svg/GroupIcon";
// import HomeIcon from "@/svg/HomeIcon";
// import InboxIcon from "@/svg/InboxIcon";
// import OpenFolderIcon from "@/svg/OpenFolderIcon";

import CogIcon from "@/svg/CogIcon";
import HomeIcon from "@/svg/HomeIcon";
import MyLearningIcon from "@/svg/MyLearningIcon";
import ReferralNavIcon from "@/svg/ReferralNavIcon";
import { FEATURES } from "@/config/features";

export const examPrepNavbar = [
    {
        name: "Home",
        link: "/home",
        Icon: HomeIcon,
        subLink: []
    },
    {
        name: "My Learning",
        link: "/my-learning",
        Icon: MyLearningIcon,
        subLink: []
    },
    {
        name: "Competitions",
        link: "/competitions",
        Icon: CogIcon,
        subLink: []
    },
    ...(FEATURES.complimentary ? [{
        name: "Complimentary",
        link: "/complimentary",
        Icon: MyLearningIcon,
        subLink: []
    }] : []),
]

export const skillPrepNavbar = [
    {
        name: "Overview",
        link: "/overview",
        Icon: HomeIcon,
        subLink: []
    },
    {
        name: "Courses",
        link: "/my-learning",
        Icon: MyLearningIcon,
        subLink: []
    },
    {
        name: "Certificates",
        link: "/certificates",
        Icon: CogIcon,
        subLink: []
    },
    ...(FEATURES.referEarn ? [{
        name: "Referrals",
        link: "/referrals",
        Icon: ReferralNavIcon,
        subLink: []
    }] : []),
]