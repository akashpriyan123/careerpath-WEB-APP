export default function About() {
    return (
        <div className="max-w-3xl mx-auto animate-fadeIn">
            <div className="text-center mb-10">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl mx-auto flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-xl shadow-indigo-200">
                    EP
                </div>
                <h1 className="text-3xl font-bold text-primary mb-2">About EntrancePath</h1>
                <p className="text-xl text-secondary">"Prepare smart. Choose right. Succeed early."</p>
            </div>

            <div className="card prose prose-slate max-w-none p-8">
                <h3>Our Mission</h3>
                <p>
                    EntrancePath helps students prepare for entrance exams and choose the right college after school.
                    We believe that every student deserves access to high-quality learning resources and honest guidance,
                    without the noise of commercial coaching marketplaces.
                </p>

                <h3>What We Offer</h3>
                <ul>
                    <li><strong>Focused Learning:</strong> Structured video lessons and notes for JEE, NEET, and Board exams.</li>
                    <li><strong>Distraction-Free Environment:</strong> No ads, no selling, just learning.</li>
                    <li><strong>Future-Ready Guidance:</strong> Data-driven college predictions and career advice (Coming Soon).</li>
                </ul>

                <h3>For Students, By Educators</h3>
                <p>
                    We are a team of passionate educators and developers committed to simplifying the complex journey
                    of engineering and medical entrance exams in India.
                </p>

                <div className="mt-8 pt-6 border-t border-slate-100 text-center text-sm text-slate-500">
                    <p>© 2026 EntrancePath. All rights reserved.</p>
                    <p>Version 1.0.0</p>
                </div>
            </div>
        </div>
    );
}
