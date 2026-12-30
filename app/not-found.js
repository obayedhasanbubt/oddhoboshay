export const metadata = { title: 'পেজটি পাওয়া যায়নি | অধ্যবসায়', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main style={{ maxWidth: 560, margin: '0 auto', padding: '64px 20px' }} className="bn-text">
      <h1>পেজটি পাওয়া যায়নি</h1>
      <p>ঠিকানাটি বদলে গেছে বা ভুল লেখা হয়েছে।</p>
      <p><a href="/">হোম</a> · <a href="/subjects/">বিষয়ভিত্তিক গাইড</a></p>
    </main>
  );
}
