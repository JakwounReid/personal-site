import EmailCapture from "@/components/email-capture";
import GtagLink from "@/components/gtag-link";
import { ArrowIcon } from "@/components/ui";
import { clarityCall, INTEREST } from "@/lib/booking";

// Free and email-gated: the form posts source "book" to /api/subscribe, which emails
// the download link (BOOK_URL). The link itself never appears on this page.
const CLARITY_URL = clarityCall(INTEREST.careerStrategy);
const BOOK_SUCCESS = "Check your inbox — it's on the way.";

// TODO(jakwoun): confirm the final book title — used here and in the homepage door.
const BOOK_TITLE = "The Career Switcher's Framework";

export const metadata = {
  title: `${BOOK_TITLE} — Free Book | Jakwoun Reid`,
  description:
    "A free book for career switchers: the right sequence for moving into tech from a non-traditional background. Enter your email and it's in your inbox.",
};

export default function BookPage() {
  return (
    <div className="space-y-16">
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="space-y-6">
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400">
            Build Your Path · Free book
          </p>
          {/* Main headline - analytical, not aspirational */}
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            {BOOK_TITLE}
          </h1>

          {/* Subheadline - problem-solution focused */}
          <p className="text-lg md:text-xl text-neutral-300 max-w-2xl">
            Most career switchers fail not from lack of effort, but from following the wrong sequence. This book shows you the right one.
          </p>
        </div>

        {/* Primary CTA: email gate */}
        <div className="pt-4">
          <p className="mb-3 text-sm text-neutral-400">
            It&apos;s free. Enter your email and I&apos;ll send you a copy.
          </p>
          <EmailCapture
            source="book"
            id="book-email-top"
            button="Send me the book"
            success={BOOK_SUCCESS}
          />
        </div>
      </section>

      {/* ============================================
          WHO THIS IS FOR / NOT FOR
          ============================================ */}
      <section className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">
            This book is for you if:
          </h2>
          <ul className="space-y-3">
            {/* List items - precise, outcome-focused */}
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You're switching careers and need a structured approach instead of random advice
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You want to understand which skills compound over time and which ones waste your effort
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You're making decisions based on actual patterns, not industry hype
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You have a non-traditional background and need realistic expectations for your path
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You're willing to think critically about your strategy instead of just working harder
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">
            This book is NOT for you if:
          </h2>
          <ul className="space-y-3">
            {/* Negative list - clear disqualifiers */}
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You're looking for motivational content or "you can do anything" messaging
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You expect to transition in under 6 months with minimal prior technical foundation
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You need coding tutorials or language syntax guides (this assumes self-directed learning)
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You prefer prescriptive answers over decision frameworks you can apply to your situation
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-neutral-400 flex-shrink-0 pt-1">•</span>
              <span className="text-neutral-300">
                You're already 3+ years into your career and optimizing for senior roles
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* ============================================
          WHAT YOU'LL LEARN
          ============================================ */}
      <section>
        <h2 className="text-2xl font-bold mb-6">What you'll learn:</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Each item - framework and principle-focused */}
          <div className="border border-neutral-800 p-6 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10">
            <h3 className="font-semibold mb-2">The Sequence Framework</h3>
            <p className="text-sm text-neutral-300">
              Why the order of what you learn matters more than the content itself. How to map your personal sequence based on your background and target role.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10">
            <h3 className="font-semibold mb-2">Decision Models for Learning</h3>
            <p className="text-sm text-neutral-300">
              A framework for choosing what to learn next, when to shift direction, and how to validate your choices against real hiring requirements.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10">
            <h3 className="font-semibold mb-2">Realistic Time Allocation</h3>
            <p className="text-sm text-neutral-300">
              How different learning speeds affect your timeline. What matters in your first 6 months vs. your first 2 years, and when to expect momentum.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10">
            <h3 className="font-semibold mb-2">Common Failure Patterns</h3>
            <p className="text-sm text-neutral-300">
              The specific mistakes that trap career switchers—tutorial dependency, skill obsession, poor networking strategy—and how to avoid them.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10">
            <h3 className="font-semibold mb-2">Building Credible Evidence</h3>
            <p className="text-sm text-neutral-300">
              How to demonstrate competence without a traditional resume. What actually moves hiring decisions when you're coming from outside the industry.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 transition-colors hover:border-blue-500/30 hover:bg-blue-950/10">
            <h3 className="font-semibold mb-2">From Offer to Growth</h3>
            <p className="text-sm text-neutral-300">
              How to position yourself for opportunities. What to expect in your first role, and how to accelerate learning once you're hired.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          CREDIBILITY / AUTHOR SECTION
          ============================================ */}
      <section className="border border-neutral-800 p-8">
        <h2 className="text-2xl font-bold mb-4">About the Author</h2>
        
        <p className="text-neutral-300">
          I switched into tech from a non-traditional background after trying multiple paths. Instead of following industry hype, I spent 2+ years systematically learning, failing, and discovering what actually determines success for career switchers. This book is what I learned.
        </p>
      </section>

      {/* ============================================
          CTA SECTION (BOTTOM)
          ============================================ */}
      <section 
        id="cta-section"
        className="py-12 space-y-6 text-center"
      >
        <div className="space-y-3">
          {/* Final headline - analytical framing */}
          <h2 className="text-3xl md:text-4xl font-bold">
            Get the framework. Skip the mistakes.
          </h2>
          
          {/* Brief supporting text - practical benefit */}
          <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
            A clear, structured approach to moving into tech. Based on patterns, not promises.
          </p>
        </div>

        {/* Primary CTA: email gate */}
        <div className="flex justify-center">
          <EmailCapture
            source="book"
            id="book-email-bottom"
            button="Send me the book"
            success={BOOK_SUCCESS}
          />
        </div>

        {/* Secondary text - address common concerns */}
        <p className="text-sm text-neutral-400 pt-4">
          Free. Delivered to your inbox as a PDF.
        </p>
      </section>

      {/* ============================================
          PAGE FOOTER: NEXT STEPS
          ============================================ */}
      <footer className="grid gap-4 border-t border-neutral-800 pt-10 md:grid-cols-2">
        <div className="border border-neutral-800 bg-neutral-900/50 p-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
            Coming next
          </p>
          <p className="font-bold text-white">Career Strategy Workbook</p>
          <p className="mt-2 mb-4 text-sm text-neutral-400">
            The book&apos;s exercises as a guided workbook, for your tablet or
            paper. Join the waitlist and you&apos;ll hear the day it&apos;s out.
          </p>
          <EmailCapture
            source="workbook"
            id="book-workbook-email"
            button="Join waitlist"
            success="You're on the list. I'll email you on launch day."
          />
        </div>
        <div className="flex flex-col border border-neutral-800 bg-neutral-900/50 p-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-400">
            Want help applying it?
          </p>
          <p className="font-bold text-white">Free 15-minute Clarity Call</p>
          <p className="mt-2 mb-4 flex-1 text-sm text-neutral-400">
            A quick fit and scope check, no charge. I&apos;ll point you to the
            right next step for your switch.
          </p>
          <GtagLink
            href={CLARITY_URL}
            event="booking_click"
            eventParams={{ page: "book", position: "footer", offer: "triage" }}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start border border-blue-400 bg-blue-400 px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400"
          >
            Book a Free Clarity Call
            <ArrowIcon />
          </GtagLink>
        </div>
      </footer>
    </div>
  );
}
