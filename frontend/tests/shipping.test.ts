// Mirror the shipping rule in the frontend for display purposes
const FREE_THRESHOLD = 500_000;
const FLAT_FEE = 30_000;
function calcShipping(subtotal: number) { return subtotal >= FREE_THRESHOLD ? 0 : FLAT_FEE; }

test('free shipping at 500000', () => { expect(calcShipping(500_000)).toBe(0); });
test('free shipping above threshold', () => { expect(calcShipping(600_000)).toBe(0); });
test('flat fee below threshold', () => { expect(calcShipping(499_999)).toBe(30_000); });
test('flat fee for zero subtotal', () => { expect(calcShipping(0)).toBe(30_000); });
