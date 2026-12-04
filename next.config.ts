import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        // /api 是 Next.js 的路由段（搜索接口 src/app/api/search/route.ts 住在这里），
        // 文档页 /api/rust、/api/jsonrpc 无法被 [lang]/[[...slug]] 接管，
        // 英文站又不在 /en 前缀下，于是这两个页面不可达。这里把它们转回
        // 英文 locale 的真实路由；/api/search 命中真实路由，不受影响。
        source: "/api/:path*",
        destination: "/en/api/:path*",
      },
    ];
  },
  async redirects() {
    return ["", "/zh"].flatMap((locale) => [
      {
        source: `${locale}/concepts/capability-system`,
        destination: `${locale}/capabilities/overview`,
        permanent: true,
      },
      {
        source: `${locale}/concepts/extension-system`,
        destination: `${locale}/concepts/extensions`,
        permanent: true,
      },
      {
        source: `${locale}/philosophy/five-layers`,
        destination: `${locale}/architecture/runtime-layers`,
        permanent: true,
      },
      {
        source: `${locale}/interfaces/webchat`,
        destination: `${locale}/interfaces/panel`,
        permanent: true,
      },
    ]);
  },
};

export default withMDX(nextConfig);
