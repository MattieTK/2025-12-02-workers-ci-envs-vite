/// <reference types="vite/client" />

// Cloudflare Workers CI environment variables injected via Vite define
declare const __COMMIT_SHA__: string
declare const __BRANCH__: string
declare const __BUILD_TIME__: string
