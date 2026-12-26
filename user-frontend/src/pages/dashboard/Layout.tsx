import { Outlet, useLocation } from "react-router";
import SideBar from "./sidebar/SideBar";
import "./layout.css";
import { useState } from "react";
import { ToastContainer } from 'react-toastify';
import HamburgerIcon from "@/svg/HamburgerIcon";
import BottomBar from "@/ui/tc-pp/BottomBar";
import ProfileCompletionModal from "@/ui/profile-completion/ProfileCompletionModal";

export default function Layout() {
    const [toggleMenu, setToggleMenu] = useState(false);

    return (
        <>
            <div className="flex">
                <SideBar toggleMenu={toggleMenu} handleClose={setToggleMenu} />
                <MobileHeader toggleMenu={toggleMenu} setToggleMenu={setToggleMenu} />
            </div>
            <ToastContainer />
            <ProfileCompletionModal />
        </>
    )
}


function MobileHeader({ setToggleMenu, toggleMenu }: MobileHeaderProps) {
    const { pathname } = useLocation();
    return <>
        <div className={`lg:w-[calc(100%-240px)] w-full layout-content-area ${toggleMenu ? "open" : "close"} flex flex-col justify-between`}>
            <div>
                <div className="flex justify-between items-center p-4 mobile__header">
                    <div className="flex gap-4 items-center">
                        <button onClick={() => setToggleMenu(a => !a)} className="outline-none" aria-label="Open menu">
                            <HamburgerIcon />
                        </button>
                    </div>
                    <img src="/brand-logo-wide.png" alt="Panchal Pragati" className="mobile-logo" />
                </div>
                <div key={pathname} className="page-fade"><Outlet /></div>
            </div>
            <BottomBar />
        </div>
    </>
}

interface MobileHeaderProps {
    setToggleMenu: React.Dispatch<React.SetStateAction<boolean>>,
    toggleMenu: boolean
}