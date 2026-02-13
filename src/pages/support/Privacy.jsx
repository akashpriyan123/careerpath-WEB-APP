export default function Privacy() {
    return (
        <div className="max-w-3xl mx-auto animate-fadeIn">
            <h1 className="text-2xl font-bold text-primary mb-6">Privacy Policy</h1>

            <div className="card p-8 prose prose-slate max-w-none">
                <p className="text-sm text-slate-500 mb-6">Last updated: January 20, 2026</p>

                <h3>1. Information We Collect</h3>
                <p>
                    We collect information you provide directly to us when you create an account, such as your name,
                    email address, and exam preferences. We also track your learning progress to provide personalized recommendations.
                </p>

                <h3>2. How We Use Your Information</h3>
                <p>
                    We use the information we collect to:
                </p>
                <ul>
                    <li>Provide, maintain, and improve our services</li>
                    <li>Track your learning progress and quiz scores</li>
                    <li>Send you technical notices and support messages</li>
                    <li>Personalize your dashboard experience</li>
                </ul>

                <h3>3. Data Security</h3>
                <p>
                    We implement reasonable security measures to protect your personal information.
                    Your password is encrypted, and we do not share your data with third-party advertisers.
                </p>

                <h3>4. Contact Us</h3>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at support@entrancepath.com.
                </p>
            </div>
        </div>
    );
}
