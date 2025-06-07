/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    webpack: (config) => {
        // ยกเลิกคำเตือน compatibility ของ antd v5
        config.ignoreWarnings = [
            { module: /node_modules\/antd/ }
        ];
        return config;
    },
    images: {
        // localPatterns: [
        //   {
        //     pathname: '/assets/images/**',
        //     search: '',
        //   },
        // ],
        domains: ['localhost'], // เพิ่มโดเมนที่คุณต้องการอนุญาต
    },
    env: {
        API_URL: "https://demo2.mimshack-sourc.com/",
        // API_URL: "http://localhost:7200",
    },

};

export default nextConfig;