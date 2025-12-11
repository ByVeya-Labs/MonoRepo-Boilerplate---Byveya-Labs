import { asTailarkBlockId, TailarkBlockId, TailarkRegistryConfig, TailarkBlockSpec } from '../src/tailark'

// OK: brand helper returns TailarkBlockId
const heroId: TailarkBlockId = asTailarkBlockId('@tailark/hero-section-1')

// OK: registry config shape
const cfg: TailarkRegistryConfig = {
  registries: {
    '@tailark': 'https://tailark.com/r/{name}.json'
  }
}

// OK: block spec
const spec: TailarkBlockSpec = {
  id: heroId,
  kit: 'base',
  category: 'hero',
  dependencies: ['react']
}

// @ts-expect-error wrong kit value
const badSpec: TailarkBlockSpec = { id: heroId, kit: 'core', category: 'hero' }

