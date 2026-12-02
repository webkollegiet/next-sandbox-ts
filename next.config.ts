import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [new URL("http://localhost:4000/file-bucket/**")],
		// Next.js 16 blocks image optimization from local IPs by default (400 Bad Request).
		// Needed here because the file bucket runs on localhost:4000 during development.
		dangerouslyAllowLocalIP: true,
	},
	experimental: {
		agentFeedback: true,
	},
	cacheComponents: true,
	partialPrefetching: true,
	turbopack: {
		rules: {
			"*.css": {
				loaders: ["@tailwindcss/turbopack"],
				as: "*.css",
			},
		},
	},
};

export default nextConfig;
