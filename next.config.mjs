const nextConfig = {
  distDir:
    process.env.NEXT_DIST_DIR ||
    (process.env.NODE_ENV === 'development' ? '.next-dev' : '.next'),
  async rewrites() {
    return [{ source: '/r/:path*', destination: '/registry/:path*' }];
  },
};

export default nextConfig;
