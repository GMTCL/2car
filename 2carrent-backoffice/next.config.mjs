/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'demo2.mimshack-sourc.com',
                port: '',
                pathname: '/**',
            },
        ],
    },
    webpack: (config) => {
        config.resolve.fallback = {
            ...config.resolve.fallback,
            fs: false,
        };
        return config;
    },
    env: {
        NEXT_PUBLIC_API_URL: "http://localhost:7200",
    },
    experimental: {
        turbo: false,
    },
};

export default nextConfig;