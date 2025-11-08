/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SELLER_REGISTRY_ADDRESS: string;
  // add more environment variables here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}