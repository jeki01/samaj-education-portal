const OFFERS = [
    { icon: "🎬", t: "Video lectures", s: "Short Hindi videos that show each step clearly." },
    { icon: "📝", t: "Hindi notes", s: "Easy notes with every lecture to read and revise." },
    { icon: "📘", t: "E-Book (PDF)", s: "A complete e-book you can read any time." },
    { icon: "🏅", t: "Assessment & certificate", s: "A final test, then a certificate of completion." },
];

export default function CourseOffer() {
    return (
        <section className="pd-card">
            <h2 className="pd-h2">What you get</h2>
            <div className="pd-offers">
                {OFFERS.map(o => (
                    <div key={o.t} className="pd-offer"><span>{o.icon}</span><div><b>{o.t}</b><p>{o.s}</p></div></div>
                ))}
            </div>
        </section>
    );
}
