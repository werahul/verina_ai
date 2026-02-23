export default function TermsPage() {
    return (
        <main className="min-h-screen bg-white text-bg-navy pb-24 pt-32 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-5xl font-heading font-black mb-4">Terms of Service</h1>
                    <p className="text-sm text-bg-navy/40 uppercase tracking-widest font-bold">Last Updated: February 24, 2026</p>
                </div>

                <div className="space-y-12 font-sans leading-relaxed text-lg">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                        <p className="text-bg-navy/70">
                            By accessing or using Verina AI, you agree to be bound by these Terms of Service. If you do not agree, please do not use the application.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
                        <p className="text-bg-navy/70 mb-4">Verina AI provides AI-powered conversational assistance intended for:</p>
                        <ul className="list-disc ml-6 space-y-1 text-bg-navy/70">
                            <li>Reflection</li>
                            <li>Productivity</li>
                            <li>Personal growth</li>
                            <li>General informational purposes</li>
                        </ul>
                        <p className="mt-6 p-6 bg-accent-pink/5 rounded-2xl border-l-4 border-accent-pink text-bg-navy/80 italic font-medium">
                            Verina AI does not provide medical, psychological, or legal advice.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">3. User Responsibilities</h2>
                        <p className="text-bg-navy/70 mb-4">By using Verina AI, you agree:</p>
                        <ul className="list-disc ml-6 space-y-1 text-bg-navy/70">
                            <li>Not to use the app for unlawful purposes</li>
                            <li>Not to attempt system manipulation or reverse engineering</li>
                            <li>Not to upload harmful or abusive content</li>
                            <li>To provide accurate account information</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">4. AI Disclaimer</h2>
                        <p className="text-bg-navy/70 mb-4">Verina AI generates responses using artificial intelligence systems. Responses:</p>
                        <ul className="list-disc ml-6 space-y-1 text-bg-navy/70 italic">
                            <li>May not always be accurate</li>
                            <li>Should not replace professional advice</li>
                            <li>Are for informational purposes only</li>
                        </ul>
                        <p className="mt-4 text-bg-navy/70">Users are responsible for decisions made based on AI-generated responses.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">5. Account Termination</h2>
                        <p className="text-bg-navy/70">
                            We reserve the right to suspend or terminate accounts that violate these terms, engage in abusive behavior, or attempt to exploit the system.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">6. Intellectual Property</h2>
                        <p className="text-bg-navy/70">
                            All app content, branding, design, and software are owned by Verina AI. Users may not copy, distribute, or reproduce without permission.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
                        <p className="text-bg-navy/70 mb-4">Verina AI is provided “as is” without warranties of any kind. We are not liable for:</p>
                        <ul className="list-disc ml-6 space-y-1 text-bg-navy/70">
                            <li>Indirect damages</li>
                            <li>Data loss</li>
                            <li>Business interruption</li>
                            <li>Decisions made based on AI outputs</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">8. Governing Law</h2>
                        <p className="text-bg-navy/70">
                            These Terms shall be governed by the laws of India.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">9. Contact Information</h2>
                        <div className="bg-bg-navy/5 p-8 rounded-3xl border border-bg-navy/10">
                            <p className="text-bg-navy/70">Frontiers Dev</p>
                            <p className="font-bold text-lg">contact@verinaai.com</p>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
