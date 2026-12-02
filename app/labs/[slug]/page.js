
import LabDemo from "@/components/LabDemo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { labs } from "@/data/labs";


export function generateStaticParams() {
    return labs.map((lab) => ({
        slug: lab.slug,
    }));
}

export default function LabReport({ params }) {
    return (
        <main className="report-page">

            {/* Top Navigation */}
            <nav className="report-nav">
                <Link href="/" className="report-back">
                    ← Back to Home
                </Link>

                <span>INFORMATION SECURITY · KATHMANDU UNIVERSITY</span>
            </nav>

            <Suspense fallback={<p className="report-loading">Loading report...</p>}>
                <ReportBody params={params} />
            </Suspense>

            <footer className="footer">
                <p>Information Security · Bipin Gosai · CS 30</p>
                <p>Kathmandu University</p>
            </footer>

        </main>
    );
}

async function ReportBody({ params }) {
    const { slug } = await params;

    const lab = labs.find((item) => item.slug === slug);

    if (!lab) {
        notFound();
    }

    return (
        <>
            {/* Report Header */}
            <header className="report-hero">
                <div className="report-container">
                    <span className="report-badge">
                        LAB {String(lab.id).padStart(2, "0")}
                    </span>

                    <h1>{lab.title}</h1>

                    <p>{lab.description}</p>
                </div>
            </header>

            {/* Main Content */}
            <div className="report-container report-layout">

                {/* Main Report */}
                <article className="report-content">

                    <section className="report-section" id="aim">
                        <span className="section-number">01</span>
                        <h2>Aim</h2>
                        <p>{lab.aim}</p>
                    </section>

                    <section className="report-section" id="introduction">
                        <span className="section-number">02</span>
                        <h2>Introduction</h2>
                        <p>{lab.introduction}</p>
                    </section>

                    <section className="report-section" id="objectives">
                        <span className="section-number">03</span>
                        <h2>Objectives</h2>

                        <ul>
                            {lab.objectives.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="report-section" id="tools">
                        <span className="section-number">04</span>
                        <h2>Required Tools</h2>

                        <ul>
                            {lab.tools.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section className="report-section" id="theory">
                        <span className="section-number">05</span>
                        <h2>Theory</h2>
                        <p>{lab.theory}</p>
                    </section>

                    <section className="report-section" id="algorithm">
                        <span className="section-number">06</span>
                        <h2>Algorithm</h2>

                        <ol className="algorithm-list">
                            {lab.algorithm.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </section>

                    <section className="report-section report-output-section" id="output">
                        <span className="section-number">07</span>
                        <h2>Sample Input and Output</h2>

                        <LabDemo
                            type={
                                lab.slug === "ascii-caesar-cipher"
                                    ? "caesar"
                                    : "rail"
                            }
                        />
                    </section>

                    <section className="report-section" id="conclusion">
                        <span className="section-number">08</span>
                        <h2>Conclusion</h2>
                        <p>{lab.conclusion}</p>
                    </section>

                    <Link href="/" className="back-button">
                        ← Back to All Experiments
                    </Link>

                </article>

                {/* Report Contents Sidebar */}
                <aside className="report-sidebar">
                    <h3>Report Contents</h3>

                    {[
                        ["Aim", "aim"],
                        ["Introduction", "introduction"],
                        ["Objectives", "objectives"],
                        ["Required Tools", "tools"],
                        ["Theory", "theory"],
                        ["Algorithm", "algorithm"],
                        ["Input / Output", "output"],
                        ["Conclusion", "conclusion"],
                    ].map(([name, id]) => (
                        <a key={id} href={`#${id}`}>
                            {name}
                        </a>
                    ))}
                </aside>

            </div>
        </>
    );
}
