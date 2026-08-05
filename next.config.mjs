/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['res.cloudinary.com', 'images.unsplash.com', 'pixabay.com', 'images.pexels.com'],
  },
};

export default nextConfig;
