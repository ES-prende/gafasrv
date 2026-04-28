// Public SDK for retailer integration. Implementation in Week 7.
export const SDK_VERSION = '0.0.0'

export interface SiluetaClientOptions {
  apiKey: string
  baseUrl?: string
}

export class SiluetaClient {
  constructor(private readonly options: SiluetaClientOptions) {}

  get baseUrl(): string {
    return this.options.baseUrl ?? 'https://api.silueta.app'
  }
}
