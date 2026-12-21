/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a second dev server (e.g. a preview) use its own build folder
  // instead of overwriting the main one's .next directory.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
