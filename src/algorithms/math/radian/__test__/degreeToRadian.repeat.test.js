/**
 * Repeatability tests for degreeToRadian function.
 */
import degreeToRadian from '../degreeToRadian';

describe('degreeToRadian repeatability', () => {
  const repeatCall = (degree, times) => {
    const results = [];
    for (let i = 0; i < times; i += 1) {
      results.push(degreeToRadian(degree));
    }
    return results;
  };

  test('calling with 0 twice yields identical results', () => {
    const results = repeatCall(0, 2);
    expect(results[0]).toBeCloseTo(0);
    expect(results[1]).toBeCloseTo(0);
    expect(results[0]).toBe(results[1]);
  });

  test('calling with 45 twice yields identical results', () => {
    const results = repeatCall(45, 2);
    const expected = Math.PI / 4; // 45 degrees = π/4 rad
    expect(results[0]).toBeCloseTo(expected);
    expect(results[1]).toBeCloseTo(expected);
    expect(results[0]).toBe(results[1]);
  });

  test('calling with 0 then 45 does not affect each other', () => {
    const first = degreeToRadian(0);
    const second = degreeToRadian(45);
    expect(first).toBeCloseTo(0);
    expect(second).toBeCloseTo(Math.PI / 4);
  });
});
