const nextConfig = {
  distDir:
    process.env.NEXT_DIST_DIR ||
    (process.env.NODE_ENV === 'development' ? '.next-dev' : '.next'),
  async redirects() {
    return [{ source: '/doodle', destination: '/', permanent: true }];
  },
  async rewrites() {
    return [{ source: '/r/:path*', destination: '/registry/:path*' }];
  },
  async headers() {
    return [
      {
        source: '/videos/project-demos/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=86400' }],
      },
    ];
  },
};

export default nextConfig;
