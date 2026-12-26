import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { assetUrl } from '../src/utils/assetUrl'

const REPO_ROOT = path.resolve(import.meta.dirname, '..')
const ASSETS_DIR = path.join(REPO_ROOT, 'public', 'assets', 'base')
const MANIFEST_PATH = path.join(ASSETS_DIR, 'manifest.json')

const REQUIRED_ASSETS = [
  'hero-sandworm.webp',
  'board-full.webp',
  'card-lady-jessica.webp',
  'leader-duque-leto.webp',
  'conflict-arrakina-sitiada.webp',
  'card-duna-planeta-deserto.webp',
  'card-duncan-idaho.webp',
  'card-iniciada-bene-gesserit.webp',
  'card-reveal-trio.webp',
  'intrigue-trio.webp',
  'intrigue-emboscada.webp',
  'icon-imperador.webp',
  'icon-guilda.webp',
  'icon-bene-gesserit.webp',
  'icon-fremen.webp',
  'icon-landsraad.webp',
  'icon-cidade.webp',
  'icon-especiaria.webp',
  'alliance-tokens.webp',
  'mentat-piece.webp',
  'resources-trio.webp',
  'starting-deck.webp',
  'sym-adquirir.webp',
  'sym-dobra-espacial.webp',
  'sym-agente-espadachim.webp',
  'sym-alianca.webp',
  'sym-anel-do-sinete.webp',
  'sym-comprar-carta.webp',
  'sym-comprar-intriga.webp',
  'sym-controle.webp',
  'sym-espada.webp',
  'sym-excluir.webp',
  'sym-fabricante.webp',
  'sym-influencia-faccoes.webp',
  'sym-influencia-escolha.webp',
  'sym-requisito-influencia.webp',
  'sym-seta-custo.webp',
  'sym-persuasao.webp',
  'sym-ponto-vitoria.webp',
  'sym-roubar-intriga.webp',
  'sym-tropa.webp',
  'sym-combate-espadas.webp',
  'sym-alto-conselho.webp',
  'sym-baralho-inicial.webp',
] as const

interface AssetManifestEntry {
  file: string
  width: number
  height: number
  bytes: number
}

function findPdfFiles(dir: string): string[] {
  const results: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') {
      continue
    }
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...findPdfFiles(full))
    } else if (entry.name.toLowerCase().endsWith('.pdf')) {
      results.push(full)
    }
  }
  return results
}

describe('Base game artwork assets', () => {
  it('contains manifest.json with all required optimized WebP artworks', () => {
    expect(fs.existsSync(MANIFEST_PATH)).toBe(true)
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8')) as Record<
      string,
      AssetManifestEntry
    >

    for (const file of REQUIRED_ASSETS) {
      const entry = manifest[file]
      expect(entry, `Missing manifest entry for ${file}`).toBeDefined()
      expect(entry.width).toBeGreaterThan(0)
      expect(entry.height).toBeGreaterThan(0)
      expect(entry.bytes).toBeGreaterThan(0)
      expect(entry.bytes).toBeLessThanOrEqual(450 * 1024)

      const diskPath = path.join(ASSETS_DIR, file)
      expect(fs.existsSync(diskPath), `Missing file on disk: ${diskPath}`).toBe(true)
    }
  })

  it('commits no PDF files inside the repository', () => {
    expect(findPdfFiles(REPO_ROOT)).toEqual([])
  })

  it('resolves public asset URLs with the configured Vite base path', () => {
    expect(assetUrl('assets/base/hero-sandworm.webp')).toMatch(
      /assets\/base\/hero-sandworm\.webp$/,
    )
    expect(assetUrl('/assets/base/board-full.webp')).not.toContain('//assets')
  })
})
