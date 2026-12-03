import { describe, expect, it } from 'vitest'
import {
  CANVAS_SIZES,
  RenderNotImplementedError,
  stubRenderer,
  validateRenderInput,
  type PostSpec,
  type RenderInput,
  type SlideSpec,
} from './contract'

const slide = (asset_id: string | null = null): SlideSpec => ({ asset_id, layout: 'cover', color: 'stone', headline: 'H' })
const input = (spec: Partial<PostSpec>, assets: RenderInput['assets'] = {}): RenderInput => ({
  spec: { versionId: 'v1', kind: 'post', aspect: '4:5', slides: [slide()], templateVersion: 't1', ...spec },
  assets,
})

describe('renderer contract', () => {
  it('exports every canvas at 1080 px wide (true pixel size)', () => {
    for (const size of Object.values(CANVAS_SIZES)) expect(size.width).toBe(1080)
    expect(CANVAS_SIZES['4:5'].height).toBe(1350)
  })

  it('accepts a valid single post', () => {
    expect(validateRenderInput(input({}))).toEqual([])
  })

  it('enforces carousel slide limits', () => {
    expect(validateRenderInput(input({ kind: 'carousel', slides: [slide()] }))).toContain('A carousel needs at least 2 slides.')
    const eleven = Array.from({ length: 11 }, () => slide())
    expect(validateRenderInput(input({ kind: 'carousel', slides: eleven }))).toContain('A carousel can have at most 10 slides.')
  })

  it('flags slides whose photo was not provided', () => {
    expect(validateRenderInput(input({ slides: [slide('asset-1')] }))).toEqual([
      'Slide 1 uses a photo that was not provided to the renderer.',
    ])
    const assets = { 'asset-1': { id: 'asset-1', url: 'data:,', width: 10, height: 10, origin: 'real' as const } }
    expect(validateRenderInput(input({ slides: [slide('asset-1')] }, assets))).toEqual([])
  })

  it('keeps stories and feed aspects apart', () => {
    expect(validateRenderInput(input({ kind: 'story', aspect: '4:5' }))).toContain('A story must be 9:16.')
    expect(validateRenderInput(input({ aspect: '9:16' }))).toHaveLength(1)
  })

  it('stub renderer refuses with a clear not-implemented error', async () => {
    await expect(stubRenderer.render(input({}))).rejects.toBeInstanceOf(RenderNotImplementedError)
  })
})
