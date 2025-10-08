// scripts/fetchSitemap.ts
import fs from 'fs';
import path from 'path';
import https from 'https';

const fetchSitemap = async (): Promise<void> => {
  const url = `https://makestyle.shoppin.no/api/67e50186afc6f09cae0bd1f2/sitemap.xml?url=${process.env.NEXT_PUBLIC_HOSTNAME}`;

  const options = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer 67ea84564e3caa69f10880f4|X4qr8jZTVUD9NjnOYflO3x3sQVGUzDqHPWaMdP02d9a12d5f',
    },
  };

  return new Promise((resolve, reject) => {
    https.get(url, options, (res) => {
      let data = '';

      res.on('data', (chunk: Buffer) => {
        data += chunk.toString();
      });

      res.on('end', () => {
        const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');
        fs.writeFileSync(outputPath, data, 'utf8');
        console.log('✅ sitemap.xml written successfully');
        resolve();
      });
    }).on('error', (err) => {
      console.error('❌ Error fetching sitemap:', err);
      reject(err);
    });
  });
};

export default fetchSitemap;
