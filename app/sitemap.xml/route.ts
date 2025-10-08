// app/sitemap.xml/route.ts
import { NextResponse } from 'next/server';

export const revalidate = 0; // ✅ disables Next.js static caching completely

export async function GET() {
  const url = `https://makestyle.shoppin.no/api/67e50186afc6f09cae0bd1f2/sitemap.xml?url=${process.env.NEXT_PUBLIC_HOSTNAME}`;

  const res = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
    headers: {
      'Authorization': 'Bearer 67ea84564e3caa69f10880f4|X4qr8jZTVUD9NjnOYflO3x3sQVGUzDqHPWaMdP02d9a12d5f',
    },
  });

  if (!res.ok) {
    return new NextResponse('Failed to fetch sitemap', { status: 500 });
  }

  const data = await res.text();
  console.log('Sitemap data:', data);
  return new NextResponse(data, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate', // ✅ browser/CDN no cache
      'Pragma': 'no-cache',
      'Expires': '0'
    },
  });
}
