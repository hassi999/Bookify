import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: { remotePatterns: [
             { protocol: 'https', hostname: 'covers.openlibrary.org' },
            { protocol: 'https', hostname: 'lspfdyhgsrgsxcju.public.blob.vercel-storage.com' },
            {protocol: 'https', hostname: 'bd9zbdwx14h8sdqz.public.blob.vercel-storage.com'}
        ]}
};

export default nextConfig;