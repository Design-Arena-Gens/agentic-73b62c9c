import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <section className="bg-gradient-to-b from-brand-50 to-white border-b">
        <div className="container py-16">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <span className="inline-flex items-center rounded-full bg-brand-100 text-brand-700 px-3 py-1 text-sm font-medium">Aurora Diamonds</span>
              <h1 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
                WhatsApp Concierge for Luxury Diamond Jewellery
              </h1>
              <p className="text-lg text-gray-600 mt-6">
                A conversational shopping assistant that answers questions, curates pieces, and guides customers from inquiry to purchase directly on WhatsApp.
              </p>
              <div className="mt-8 flex gap-3">
                <a href="https://developers.facebook.com/docs/whatsapp/cloud-api/get-started" target="_blank" rel="noreferrer" className="px-5 py-3 rounded-md bg-brand-600 hover:bg-brand-700 text-white font-medium">Setup WhatsApp Cloud API</a>
                <Link href="/api/whatsapp" className="px-5 py-3 rounded-md border border-gray-300 hover:bg-gray-50 font-medium">Webhook Endpoint</Link>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-lg">Sample Conversation</h3>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex gap-3">
                    <div className="rounded-lg bg-gray-100 px-3 py-2">Hi, I?m looking for an engagement ring around $3000.</div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="rounded-lg bg-brand-600 text-white px-3 py-2">Congrats! I can help. Do you prefer a solitaire or halo style? What ring size?</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="rounded-lg bg-gray-100 px-3 py-2">Halo, size 6. Maybe oval cut.</div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="rounded-lg bg-brand-600 text-white px-3 py-2">Got it. I found 3 oval halo rings that fit your budget. Would you like photos and specs?</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container py-16 grid md:grid-cols-3 gap-6">
          <Card title="Curate" desc="Guides by budget, shape, and style with clear trade-offs." />
          <Card title="Educate" desc="Answers FAQs: 4Cs, certification, ring sizes, care, and insurance." />
          <Card title="Convert" desc="Collects contact details, sends photos, and books appointments." />
        </div>
      </section>

      <section className="border-t">
        <div className="container py-16">
          <h2 className="text-2xl font-semibold">Webhook Configuration</h2>
          <ol className="list-decimal ml-6 mt-4 space-y-2 text-gray-700">
            <li>Create a WhatsApp Business app on Meta for Developers.</li>
            <li>Set the webhook URL to <code>https://agentic-73b62c9c.vercel.app/api/whatsapp</code> and verify with your token.</li>
            <li>Set environment variables for sending messages: <code>WHATSAPP_VERIFY_TOKEN</code>, <code>WHATSAPP_TOKEN</code>, <code>WHATSAPP_PHONE_NUMBER_ID</code>.</li>
          </ol>
        </div>
      </section>
    </main>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border p-6 bg-white">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-600 mt-2">{desc}</p>
    </div>
  );
}
