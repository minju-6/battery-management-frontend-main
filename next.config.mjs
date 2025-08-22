/** @type {import('next').NextConfig} */
const nextConfig = {
    async redirects(){
        return [
            {
                source: '/',
                destination: '/login',
                permanent: false,
            }
        ]
    },
    async rewrites() {
        return [
            {
                source: '/authenticate',
                destination: `${process.env.NEXT_PUBLIC_HOST_URL}/authenticate`
            },
            {
                source: '/api/v1/:path*',
                destination: `${process.env.NEXT_PUBLIC_HOST_URL}/api/v1/:path*`
            }
        ]
    }
};

export default nextConfig;
