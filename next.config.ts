import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 'output: export' was removed on 1 Jan 2027. Odoo ingests leads from the
  // leads@quicksignage.com.au mailbox, and a static export has no server, so
  // the site could not send that email itself — it depended on FormSubmit,
  // whose domain was then suspended. /api/lead now sends it directly, which
  // needs a Node runtime. Vercel runs Next.js natively, so pages are still
  // prerendered as static HTML; only the one API route is dynamic.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
