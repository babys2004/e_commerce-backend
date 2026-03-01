export const phoneValidation = (number) => {
  const num = String(number).trim();

  if (!/^\d+$/.test(num)) {
    return { valid: false, message: 'Bu nomer däl' };
  }

  if (num.length !== 8) {
    return { valid: false, message: 'Nomer ýalňyş — 8 sifr bolmaly' };
  }

  const prefixes = ['61', '62', '63', '64', '65', '71'];
  const prefix = num.slice(0, 2);

  if (!prefixes.includes(prefix)) {
    return { valid: false, message: 'Nomerin formaty ýalňyş' };
  }

  return { valid: true, message: 'OK' };
};
