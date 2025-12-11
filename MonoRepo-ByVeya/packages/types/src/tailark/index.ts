/**
 * @category Tailark
 * @since 0.2.0
 * Tailark registry configuration entry mapping a namespace to a URL template.
 * Example: { "@tailark": "https://tailark.com/r/{name}.json" }
 */
export interface TailarkRegistryConfig {
  /** Registry namespace key, e.g. "@tailark" */
  registries: Record<string, string>
}

/**
 * @category Tailark
 * @since 0.2.0
 * A single Tailark registry entry.
 */
export interface TailarkRegistryEntry {
  /** Human-readable name, e.g. "@tailark" */
  name: string
  /** URL template containing {name} placeholder */
  urlTemplate: string
  /** Optional description for documentation */
  description?: string
}

/**
 * @category Tailark
 * @since 0.2.0
 * Supported Tailark kits for blocks.
 */
export type TailarkKit = 'base' | 'mist'

/**
 * @category Tailark
 * @since 0.2.0
 * Branded ID for a Tailark block (e.g., "@tailark/hero-section-1").
 */
export type TailarkBlockId = string & { readonly __brand: 'TailarkBlockId' }

/**
 * @category Tailark
 * @since 0.2.0
 * Specification describing a Tailark block.
 */
export interface TailarkBlockSpec {
  /** Block identifier, e.g. "@tailark/hero-section-1" */
  id: TailarkBlockId
  /** Tailark kit that the block belongs to */
  kit: TailarkKit
  /** Category slug, e.g. "hero", "pricing" */
  category: string
  /** Optional list of package or block dependencies */
  dependencies?: string[]
}

/**
 * @category Tailark
 * @since 0.2.0
 * Install request for one or more Tailark blocks.
 */
export interface TailarkInstallRequest {
  /** Blocks to install */
  blocks: TailarkBlockId[]
}

/**
 * @category Tailark
 * @since 0.2.0
 * Result summary after installing blocks.
 */
export interface TailarkInstallResult {
  /** Files added to the project */
  filesAdded: string[]
  /** Optional notes e.g. manual steps */
  notes?: string
}

/**
 * @category Tailark
 * @since 0.2.0
 * Helper to brand a string as TailarkBlockId.
 * @example
 * const id = asTailarkBlockId('@tailark/hero-section-1')
 */
export const asTailarkBlockId = (id: string) => id as TailarkBlockId

