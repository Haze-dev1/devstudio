import type { Transition } from "framer-motion";

/**
 * Shared motion vocabulary for the notebook.
 *
 * Apple describes a spring with two designer-facing numbers instead of the
 * physics triplet: a *damping ratio* (how much it overshoots) and a *response*
 * (how quickly it reaches the target, in seconds). Framer Motion's
 * `bounce` + `duration` spring API maps onto those directly:
 *
 *   damping 1.0  →  bounce 0     — critically damped, settles with no overshoot
 *   damping 0.8  →  bounce ~0.2  — a little overshoot
 *
 * `duration` here is the *response*, not a playback length. A spring has no
 * fixed duration; retargeting it mid-flight continues from wherever the element
 * currently is, which is what makes an interrupted gesture look continuous
 * instead of jumping.
 *
 * House rule: critically damped everywhere by default. Bounce is reserved for
 * motion the reader's own momentum caused — overshoot on a card you flicked
 * feels right, overshoot on a menu that merely appeared feels wrong.
 */

/** Default settle for cards and panels. damping 1.0 / response 0.4 */
export const settle: Transition = { type: "spring", bounce: 0, duration: 0.4 };

/** Snappier settle for small elements — tags, chips, icons. response 0.3 */
export const snap: Transition = { type: "spring", bounce: 0, duration: 0.3 };

/**
 * Press feedback. Response is deliberately short: the press must land under the
 * finger, not trail it. Feedback fires on pointer-down, never on release.
 */
export const press: Transition = { type: "spring", bounce: 0, duration: 0.18 };

/**
 * The one place bounce is earned — motion that continues something the reader
 * physically started. damping ~0.8 / response 0.3
 */
export const momentum: Transition = {
  type: "spring",
  bounce: 0.2,
  duration: 0.3,
};

/** Panels and sheets arriving from an edge. Apple ships damping 0.8 / response 0.3 here. */
export const sheet: Transition = { type: "spring", bounce: 0.15, duration: 0.35 };

/**
 * Mirrored easing pair for reversible CSS transitions — the outbound path and
 * the return path are inverses of each other, so a thing leaves the way it came.
 */
export const ease = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  in: "cubic-bezier(0.64, 0, 0.78, 0)",
} as const;
