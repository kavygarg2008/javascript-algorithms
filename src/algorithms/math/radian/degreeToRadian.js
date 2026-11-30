/**
 * @param {number} degree
 * @return {number}
 */
/**
 * Convert degree to radian.
 * @param {number} degree - Must be a finite number.
 * @returns {number} Radian value.
 * @pure This function is pure: no external state, no mutation of inputs.
 */
export default function degreeToRadian(degree) {
  return degree * (Math.PI / 180);
}
