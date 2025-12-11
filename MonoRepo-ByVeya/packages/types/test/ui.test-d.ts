import type { Theme, ZIndexScale, MotionScale } from '../src/ui'

declare const theme: Theme

// OK: access nested scales
const modalZ: ZIndexScale['modal'] = theme.zIndex.modal
const easingStd: MotionScale['easing']['standard'] = theme.motion.easing.standard

// @ts-expect-error missing key should error
const badZ: ZIndexScale['drawer'] = theme.zIndex.modal

