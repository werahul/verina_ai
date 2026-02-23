export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-white text-bg-navy pb-24 pt-32 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-5xl font-heading font-black mb-4">Privacy Policy</h1>
                    <p className="text-sm text-bg-navy/40 uppercase tracking-widest font-bold">Last Updated: February 24, 2026</p>
                </div>

                <div className="space-y-12 font-sans leading-relaxed text-lg">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                        <p className="text-bg-navy/70">
                            Welcome to Verina AI. Verina AI (“we,” “our,” or “us”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and safeguard your information when you use the Verina AI mobile application and related services. By using Verina AI, you agree to the practices described in this policy.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
                        <p className="text-bg-navy/70 mb-4">
                            To provide intelligent and personalized conversations, we may collect the following categories of information:
                        </p>

                        <div className="space-y-4">
                            <div>
                                <h3 className="font-bold text-bg-navy underline decoration-primary-purple decoration-2 underline-offset-4 mb-2">A. Information You Provide</h3>
                                <ul className="list-disc ml-6 space-y-1 text-bg-navy/70">
                                    <li>Messages and conversation content</li>
                                    <li>Account information (such as email, username)</li>
                                    <li>Feedback or support inquiries</li>
                                    <li>Voice input</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-bold text-bg-navy underline decoration-primary-blue decoration-2 underline-offset-4 mb-2">B. Automatically Collected Information</h3>
                                <ul className="list-disc ml-6 space-y-1 text-bg-navy/70">
                                    <li>Device type and operating system</li>
                                    <li>App usage data</li>
                                    <li>Log data (IP address, timestamps)</li>
                                    <li>Crash reports and diagnostics</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-bold text-bg-navy underline decoration-accent-pink decoration-2 underline-offset-4 mb-2">C. Optional Information</h3>
                                <p className="text-bg-navy/70">If enabled by you: Notifications preferences</p>
                            </div>
                        </div>
                        <p className="mt-6 font-bold text-primary-purple italic">We do not sell personal data to third parties.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
                        <p className="text-bg-navy/70 mb-4">We use collected information to:</p>
                        <ul className="list-disc ml-6 space-y-1 text-bg-navy/70">
                            <li>Provide and improve AI conversation services</li>
                            <li>Personalize your experience</li>
                            <li>Maintain app security and performance</li>
                            <li>Respond to support requests</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                        <p className="mt-4 text-bg-navy/70 italic">Conversation data may be processed by AI systems to generate responses.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">4. Data Storage & Security</h2>
                        <p className="text-bg-navy/70">
                            We implement reasonable technical and organizational safeguards to protect your data, including: Secure cloud storage, Encrypted transmission (HTTPS), and Restricted internal access. However, no digital system can guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">5. Data Retention</h2>
                        <p className="text-bg-navy/70">
                            We retain user data only as long as necessary to provide services, improve system performance, and meet legal requirements. You may request account deletion at any time.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
                        <p className="text-bg-navy/70 mb-4">Depending on your jurisdiction, you may have the right to access, correct, or delete your data, and withdraw consent or request portability.</p>
                        <p className="text-bg-navy/70">
                            To exercise these rights, contact us at: <span className="font-bold text-primary-purple">contact@verinaai.com</span>
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">7. Children’s Privacy</h2>
                        <p className="text-bg-navy/70">
                            Verina AI is not intended for children under 13 years of age. We do not knowingly collect personal information from children.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">8. Third-Party Services</h2>
                        <p className="text-bg-navy/70">
                            We may use trusted third-party services for cloud hosting, analytics, and AI processing. These providers are required to maintain data confidentiality.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">9. Google Play Compliance</h2>
                        <p className="text-bg-navy/70">
                            Verina AI complies with Google Play’s User Data Policy and Data Safety requirements. We only collect data necessary to operate and improve the service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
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
