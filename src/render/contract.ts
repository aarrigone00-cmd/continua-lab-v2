/**
 * SHARED POST RENDERER CONTRACT — "post spec → JPEG images"
 * =========================================================
 * The ONE renderer (ADR 0001 §2.4) turns a stored post version into the exact
 * images that are critiqued, approved and published. Whatever wins the M0
 * render spike (server inside `job-runner`, or browser at `awaiting_render`)
 * must implement `PostRenderer` below, so the studio preview, the critic and
 * the publisher all see the same pixels.
 *
 * Rules every implementation must follow:
 * 1. Render at true pixel size (1080 px wide, see `CANVAS_SIZES`); scale
 *    only for on-screen preview, never for export.
 * 2. Output JPEG only (Instagram accepts JPEG only), each file ≤ `MAX_JPEG_BYTES`.
 * 3. Deterministic: the same `RenderInput` (incl. `templateVersion`) gives the
 *    same image, so an approved version can be re-rendered for publishing.
 * 4. Assets with `origin: 'ai'` must carry a visible "AI image" label in the
 *    artwork (CLAUDE.md: AI imagery is labelled, never presented as a product).
 * 5. Only assets the caller resolved are drawn; the renderer never fetches
 *    asset lists itself and never decides which photos are allowed (the job
 *    runner only passes approved, rights-cleared assets).
 * 6. Post artwork uses its own fixed palette from the template, not app UI tokens.
 *
 * Status: types only. `stubRenderer` throws until the spike picks a runtime.
 */

/** Feed and story aspects. Feed range 4:5 → 1.91:1 is from Meta's content-publishing docs (ADR 0001). */
export type Aspect = '4:5' | '1:1' | '1.91:1' | '9:16'

export type PostKind = 'post' | 'carousel' | 'story'

export interface CanvasSize {
  width: number
  height: number
}

/** Export canvas per aspect, 1080 px wide. 9:16 (story) is NOT yet verified against Meta docs — Nico/Achille to confirm. */
export const CANVAS_SIZES: Readonly<Record<Aspect, CanvasSize>> = {
  '4:5': { width: 1080, height: 1350 },
  '1:1': { width: 1080, height: 1080 },
  '1.91:1': { width: 1080, height: 566 },
  '9:16': { width: 1080, height: 1920 },
}

/** Instagram image limit quoted in ADR 0001 (8 MB). */
export const MAX_JPEG_BYTES = 8 * 1024 * 1024

/** Instagram carousel limit quoted in ADR 0001. */
export const MAX_CAROUSEL_SLIDES = 10

/**
 * One slide, in the same shape as the stored `slides` jsonb (v1
 * `content_items.slides`, carried into v2 `post_versions`), so the job runner
 * can pass rows through without mapping. Field names are snake_case on purpose.
 */
export interface SlideSpec {
  /** `brand_assets.id`, or null for a type-only slide. */
  asset_id: string | null
  /** Template layout id, defined by Ettore's templates. */
  layout: string
  /** Template colour id (from the artwork palette, not a raw hex). */
  color: string
  kicker?: string
  headline?: string
  body?: string
}

export interface PostSpec {
  /** `post_versions.id` being rendered. */
  versionId: string
  kind: PostKind
  aspect: Aspect
  slides: readonly SlideSpec[]
  /** Version of the template set, so a re-render matches the approved image. */
  templateVersion: string
}

/** An asset the caller has already resolved and cleared for use. */
export interface ResolvedAsset {
  id: string
  /** Short-lived signed URL (private `brand-assets` bucket) or a data URL. */
  url: string
  width: number
  height: number
  /** 'real' photography vs AI-generated (must be labelled in the artwork). */
  origin: 'real' | 'ai'
  /** Alt text for accessibility in previews. */
  alt?: string
}

export interface RenderInput {
  spec: PostSpec
  /** Keyed by asset id; must contain every non-null `asset_id` in the slides. */
  assets: Readonly<Record<string, ResolvedAsset>>
}

export interface RenderOptions {
  /** JPEG quality 0–1. Default chosen by the spike to stay under MAX_JPEG_BYTES. */
  jpegQuality?: number
  signal?: AbortSignal
}

export interface RenderedSlide {
  index: number
  width: number
  height: number
  mimeType: 'image/jpeg'
  bytes: Uint8Array
}

export interface RenderResult {
  slides: RenderedSlide[]
  /** Which implementation produced the images, e.g. "server-satori@1". */
  rendererId: string
  templateVersion: string
}

export interface PostRenderer {
  readonly id: string
  render(input: RenderInput, options?: RenderOptions): Promise<RenderResult>
}

/**
 * Checks a render input before any work is done. Returns plain-language
 * problems; an empty list means the input is renderable.
 */
export function validateRenderInput(input: RenderInput): string[] {
  const { spec, assets } = input
  const problems: string[] = []
  const count = spec.slides.length

  if (count === 0) problems.push('The post has no slides.')
  if (spec.kind === 'carousel') {
    if (count < 2) problems.push('A carousel needs at least 2 slides.')
    if (count > MAX_CAROUSEL_SLIDES) problems.push(`A carousel can have at most ${MAX_CAROUSEL_SLIDES} slides.`)
  } else if (count > 1) {
    problems.push(`A ${spec.kind} has exactly one slide.`)
  }

  if (spec.kind === 'story' && spec.aspect !== '9:16') problems.push('A story must be 9:16.')
  if (spec.kind !== 'story' && spec.aspect === '9:16') problems.push('9:16 is only for stories; feed posts use 4:5 to 1.91:1.')

  spec.slides.forEach((slide, i) => {
    if (slide.asset_id !== null && !(slide.asset_id in assets)) {
      problems.push(`Slide ${i + 1} uses a photo that was not provided to the renderer.`)
    }
  })

  if (!spec.templateVersion) problems.push('The template version is missing.')
  return problems
}

export class RenderNotImplementedError extends Error {
  constructor() {
    super('The post renderer is not implemented yet (decided by the M0 render spike, ADR 0002).')
    this.name = 'RenderNotImplementedError'
  }
}

/** Placeholder until the spike lands. Validates, then refuses. */
export const stubRenderer: PostRenderer = {
  id: 'stub',
  render(input) {
    const problems = validateRenderInput(input)
    if (problems.length > 0) return Promise.reject(new Error(problems.join(' ')))
    return Promise.reject(new RenderNotImplementedError())
  },
}
