import Image from "next/image";
import Link from "next/link";
import DownloadForm from "@/components/download-form";
import { CheckIcon } from "@/components/ui";

// The book is free: email in, PDF out. Chapters 1–3 are also on the blog.
const BOOK_PDF = "/downloads/you-dont-need-a-traditional-path.pdf";

const DESCRIPTION =
  "A free book for career changers and people breaking into tech without the usual credentials: ten chapters, each with one core lesson and exercises you can use this week.";

export const metadata = {
  title: "You Don't Need a Traditional Path — Free Book | Jakwoun Reid",
  description: DESCRIPTION,
  alternates: { canonical: "https://jakwoun.me/book" },
  openGraph: {
    title: "You Don't Need a Traditional Path — You Need a Strategy",
    description: DESCRIPTION,
    url: "https://jakwoun.me/book",
    images: [{ url: "/images/book-cover.jpg", width: 1600, height: 2560 }],
    type: "book",
  },
};

const chapters: { title: string; slug?: string }[] = [
  { title: "You Don't Need a Traditional Path — You Need a Strategy", slug: "build-your-path-ch1-you-dont-need-a-traditional-path" },
  { title: "Community Is a Cheat Code", slug: "build-your-path-ch2-community-is-a-cheat-code" },
  { title: "Experimentation Is Not Failure", slug: "build-your-path-ch3-experimentation-is-not-failure" },
  { title: "Transferable Skills Are Your Hidden Advantage" },
  { title: "Consistency Beats Credentials" },
  { title: "Networking Is Listening, Not Selling" },
  { title: "Burnout Is Feedback, Not Weakness" },
  { title: "Build Systems That Can't Be Taken From You" },
  { title: "Your First Tech Job Is Not the Destination" },
  { title: "Become the Architect of Your Own Path" },
];

const forYou = [
  "You're changing careers or breaking into tech without a degree or the usual résumé.",
  "You have experience but can't see how it translates into the job you want.",
  "You're tired of random advice and want a sequence you can follow.",
];

function BookForm({ position }: { position: string }) {
  return (
    <DownloadForm
      source="book"
      file={BOOK_PDF}
      buttonLabel="Send me the book"
      downloadLabel="Download the book (PDF)"
      successTitle="It's yours."
      successBody="Start with chapter 1, and do the exercise at the end before you move on. That's where the book works."
      position={position}
    />
  );
}

export default function BookPage() {
  return (
    <div className="space-y-20">
      {/* ── HERO ── */}
      <section className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Free book</p>
          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl">
            You Don&apos;t Need a Traditional Path.{" "}
            <span className="text-blue-400">You Need a Strategy.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-neutral-300">
            I went from an IT service desk certificate to enterprise software
            engineering without a CS degree. This is the framework I used, in ten
            short chapters, each with one lesson and an exercise you can do this
            week.
          </p>
          <div className="mt-8 max-w-xl">
            <BookForm position="hero" />
            <p className="mt-3 text-xs text-neutral-600">
              Free PDF. You&apos;ll also get occasional notes on building a career on
              your own terms. Unsubscribe any time.
            </p>
          </div>
        </div>
        <div className="mx-auto w-56 md:w-full">
          <Image
            src="/images/book-cover.jpg"
            alt="Cover of You Don't Need a Traditional Path — You Need a Strategy, by Jakwoun Reid"
            width={800}
            height={1280}
            className="shadow-2xl shadow-blue-950/50"
            priority
          />
        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
      <section className="max-w-3xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Who it&apos;s for</p>
        <ul className="space-y-3">
          {forYou.map((t) => (
            <li key={t} className="flex gap-3 text-neutral-300">
              <CheckIcon className="mt-1" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── CHAPTERS ── */}
      <section className="max-w-3xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">Inside</p>
        <h2 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">Ten chapters. Read the first three now.</h2>
        <ol className="divide-y divide-neutral-800 border-y border-neutral-800">
          {chapters.map(({ title, slug }, i) => (
            <li key={title} className="flex items-center gap-4 py-3">
              <span className="w-8 font-mono text-sm font-black text-blue-400/60">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-neutral-200">{title}</span>
              {slug ? (
                <Link href={`/blog/${slug}`} className="text-sm font-semibold text-blue-400 hover:text-blue-300">
                  Read free →
                </Link>
              ) : (
                <span className="text-xs uppercase tracking-widest text-neutral-400">In the book</span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* ── AUTHOR ── */}
      <section className="max-w-3xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">About the author</p>
        <p className="text-neutral-300">
          Jakwoun Reid is a software engineer and technology facilitator in
          Milwaukee. He came into tech through i.c.stars and an MATC certificate,
          spent four years building financial software at Northwestern Mutual,
          and now teaches adults changing careers at i.c.stars.
        </p>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="max-w-2xl border border-neutral-800 bg-neutral-900/50 p-8">
        <h2 className="mb-2 text-2xl font-black tracking-tight">Get the whole book, free.</h2>
        <p className="mb-6 text-neutral-400">All ten chapters and every exercise, as a PDF you can read on any device or print.</p>
        <BookForm position="footer" />
      </section>
    </div>
  );
}
