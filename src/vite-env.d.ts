/// <reference types="vite/client" />

declare module '*?inline' {
  const source: string;
  export default source;
}

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_TIMEOUT_MS: string;
  readonly VITE_USE_MOCK_DATA: string;
  readonly VITE_APP_ENV: string;
  readonly VITE_X_AUTHORIZATION: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
