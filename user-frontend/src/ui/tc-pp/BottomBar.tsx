export default function BottomBar() {
    const year = new Date().getFullYear();
    return (
        <footer className="app-footer">
            <p>© {year} Panchal Pragati · Panchal Samaj. All rights reserved.</p>
            <nav>
                <a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer">Terms</a>
                <span aria-hidden="true">·</span>
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy</a>
            </nav>
        </footer>
    )
}
