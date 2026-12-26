import SearchBar from "@/ui/search/SearchBar";
import "./home-page.css";
import CourseList from "./components/course-list/CourseList";
import HomeThemeProvider from "./hook/HomeThemeProvider";
import { Link } from "react-router";
import { FEATURES } from "@/config/features";
import UseProfileDetails from "../profile/hooks/useProfileDetails";
import { getProfileCompletion, type StudentProfileLike } from "@/constants/student-profile";

const QUICK_LINKS = [
  { to: "/my-learning", icon: "📚", title: "My Learning", sub: "Continue your tests", tone: "violet" },
  { to: "/competitions", icon: "🏆", title: "Competitions", sub: "Compete & win", tone: "amber" },
  ...(FEATURES.complimentary ? [{ to: "/complimentary", icon: "🎁", title: "Complimentary", sub: "Free resources", tone: "pink" }] : []),
  { to: "/wishlist", icon: "💜", title: "Wishlist", sub: "Saved courses", tone: "pink" },
  { to: "/profile", icon: "👤", title: "My Profile", sub: "Update your details", tone: "teal" },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function HomePage() {
  const { ProfileDetailsData } = UseProfileDetails();
  const name = ProfileDetailsData?.firstName?.trim();
  const { percent } = getProfileCompletion(ProfileDetailsData as unknown as StudentProfileLike);
  const profileLoaded = Boolean(ProfileDetailsData?._id);

  return (
    <HomeThemeProvider>
      <div className="p-4 home-page">
        <SearchBar />

        {/* Hero */}
        <section className="home-hero">
          <div className="home-hero-text">
            <p className="home-hero-hi">नमस्ते{name ? `, ${name}` : ""}! 🙏 <span>{greeting()}</span></p>
            <h1 className="home-hero-title">
              पंचाल समाज की प्रगति,<br /><span>आपकी सफलता!</span>
            </h1>
            <p className="home-hero-sub">Chapter-wise board tests, competitions and free study material — all in one place.</p>
            <div className="home-hero-ctas">
              <Link to="/my-learning" className="home-hero-btn home-hero-btn-light">Start learning →</Link>
              <Link to="/competitions" className="home-hero-btn home-hero-btn-ghost">🏆 Competitions</Link>
            </div>
          </div>
          <div className="home-hero-art" aria-hidden="true">
            <div className="home-hero-orb home-hero-orb--1" />
            <div className="home-hero-orb home-hero-orb--2" />
            <div className="home-hero-badge home-hero-badge--1">📝 Board Tests</div>
            <div className="home-hero-badge home-hero-badge--2">⭐ Compete & Win</div>
            <div className="home-hero-emoji">🎓</div>
          </div>
        </section>

        {/* Quick links */}
        <nav className="home-quick" aria-label="Quick links">
          {QUICK_LINKS.map((q) => (
            <Link key={q.to} to={q.to} className={`home-quick-tile tone-${q.tone}`}>
              <span className="home-quick-icon">{q.icon}</span>
              <span className="home-quick-title">{q.title}</span>
              <span className="home-quick-sub">{q.sub}</span>
            </Link>
          ))}
        </nav>

        <CourseList />

        {/* Profile nudge */}
        {profileLoaded && percent < 100 && (
          <Link to="/profile?complete=1" className="home-nudge home-nudge-bottom page-fade">
            <div className="home-nudge-ring" style={{ ["--p" as string]: `${percent}` }}>
              <span>{percent}%</span>
            </div>
            <div className="home-nudge-text">
              <div className="home-nudge-title">Complete your profile</div>
              <div className="home-nudge-sub">Add your class, board & subjects to get the right courses.</div>
            </div>
            <span className="home-nudge-arrow">›</span>
          </Link>
        )}

      </div>
    </HomeThemeProvider>
  );
}
