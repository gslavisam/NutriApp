// Helper to multiply quantities in ingredient text strings
export function multiplyIngredient(ing: string, multiplier: number): string {
  if (multiplier === 1) return ing;
  
  const cleanIng = ing.replace(/^[•-\s\*]+/, '').trim();
  
  // 1. Fractions on start (e.g. 1/2, 3/4)
  const fractionRegex = /^(\d+)\/(\d+)(.*)$/;
  const fractionMatch = cleanIng.match(fractionRegex);
  if (fractionMatch) {
    const num = parseInt(fractionMatch[1], 10);
    const den = parseInt(fractionMatch[2], 10);
    const rest = fractionMatch[3];
    const val = (num / den) * multiplier;
    const formattedVal = val % 1 === 0 ? val.toString() : val.toFixed(1).replace('.0', '');
    return `${formattedVal}${rest}`;
  }
  
  // 2. Integers and decimals (e.g. 100, 1.5, 1,5)
  const numberRegex = /^(\d+(?:[.,]\d+)?)(.*)$/;
  const numberMatch = cleanIng.match(numberRegex);
  if (numberMatch) {
    const rawNum = numberMatch[1].replace(',', '.');
    const num = parseFloat(rawNum);
    const rest = numberMatch[2];
    if (!isNaN(num)) {
      const val = num * multiplier;
      const formattedVal = val % 1 === 0 ? val.toString() : val.toFixed(2).replace(/\.?0+$/, '');
      return `${formattedVal}${rest}`;
    }
  }
  
  return cleanIng;
}

// Convert ingredients to standard store packaging or whole units, and filter out trivial domestic items (e.g. water, salt)
export function convertToStandardPackage(ing: string, multiplier: number = 1): { name: string; isTrivial: boolean } {
  const clean = ing.replace(/^[•\-\s\*]+/, '').trim();
  const lower = clean.toLowerCase();

  // 1. Filter out completely trivial home-staple items (like water)
  const waterRegex = /^(?:[\d\s\-\/\.\,\/]+(?:kašik[ae]|kašičic[ae]|čaš[ae]|ml|l|g)?\s*)?(?:tople\s+|hladne\s+|mlake\s+)?vod[ae]$/i;
  if (waterRegex.test(lower) || lower === 'voda' || lower === 'topla voda' || lower === 'vode') {
    return { name: '', isTrivial: true };
  }

  const saltAndPepperRegex = /^(?:prstohvat|malo|mrvica)?\s*(?:soli|bibera|soli\s+i\s+bibera)$/i;
  if (saltAndPepperRegex.test(lower)) {
    return { name: '', isTrivial: true }; // Salt/pepper is a kitchen staple, no need to buy for every recipe
  }

  // 2. Rules for translating minor recipe amounts into standard store packaging
  if (lower.includes('agav')) {
    return { name: 'Agava sirup (standardno pakovanje 250g)', isTrivial: false };
  }
  if (lower.includes('kakao')) {
    return { name: 'Sirov kakao prah (standardno pakovanje 100g/200g)', isTrivial: false };
  }
  if (lower.includes('javorov')) {
    return { name: 'Javorov sirup (standardno pakovanje 250g)', isTrivial: false };
  }
  if (lower.includes('meda') || lower.includes('med(') || lower === 'med' || (lower.includes('med') && !lower.includes('mleveni') && !lower.includes('mediteran'))) {
    if (!lower.includes('badem') && !lower.includes('mleveni') && !lower.includes('zacin')) {
      return { name: 'Prirodni med (standardno pakovanje 500g)', isTrivial: false };
    }
  }
  if (lower.includes('maslinov')) {
    return { name: 'Maslinovo ulje (standardna flaša)', isTrivial: false };
  }
  if (lower.includes('kokosov')) {
    return { name: 'Kokosovo ulje (standardna tegla)', isTrivial: false };
  }
  if (lower.includes('cimet')) {
    return { name: 'Cimet (kesica)', isTrivial: false };
  }
  if (lower.includes('vanil')) {
    return { name: 'Vanilin šećer ili ekstrakt vanile (kesica/bočica)', isTrivial: false };
  }
  if (lower.includes('prašak za pecivo') || lower.includes('prasak za pecivo')) {
    return { name: 'Prašak za pecivo (kesica)', isTrivial: false };
  }
  if (lower.includes('pomorandž') || lower.includes('pomorandz')) {
    const qty = Math.max(1, Math.round(1 * multiplier));
    return { name: `Pomorandža (${qty} kom)`, isTrivial: false };
  }
  if (lower.includes('limun')) {
    const qty = Math.max(1, Math.round(1 * multiplier));
    return { name: `Limun (${qty} kom)`, isTrivial: false };
  }
  if (lower.includes('chia') || lower.includes('čia semen')) {
    return { name: 'Čia semenke (standardno pakovanje 100g)', isTrivial: false };
  }
  if (lower.includes('lanen') || lower.includes('mleveni lan') || lower.includes('seme lana')) {
    return { name: 'Mleveni lan (standardno pakovanje 150g)', isTrivial: false };
  }
  if (lower.includes('susam')) {
    return { name: 'Susam (standardno pakovanje 100g)', isTrivial: false };
  }
  if (lower.includes('suncokret')) {
    return { name: 'Suncokretove semenke (standardno pakovanje 100g)', isTrivial: false };
  }
  if (lower.includes('golica') || lower.includes('bundevine seme') || lower.includes('bundevino sem')) {
    return { name: 'Semenke bundeve (golica) (standardno pakovanje 100g)', isTrivial: false };
  }
  if (lower.includes('origano')) {
    return { name: 'Origano (kesica)', isTrivial: false };
  }
  if (lower.includes('bosiljak')) {
    return { name: 'Bosiljak (kesica)', isTrivial: false };
  }
  if (lower.includes('badem') && (lower.includes('g ') || lower.includes('gna') || lower.includes('mleveni') || lower.includes('šaka') || lower.includes('saka') || lower.includes('komad')) && !lower.includes('mleko')) {
    return { name: 'Bademi (standardno pakovanje 100g/200g)', isTrivial: false };
  }
  if (lower.includes('lešnik') && (lower.includes('g ') || lower.includes('mleveni') || lower.includes('šaka') || lower.includes('saka') || lower.includes('komad'))) {
    return { name: 'Pečeni lešnik (standardno pakovanje 100g/200g)', isTrivial: false };
  }
  if (lower.includes('orah') || lower.includes('oraha')) {
    return { name: 'Orah (standardno pakovanje 100g)', isTrivial: false };
  }

  // Fallback
  return { name: multiplyIngredient(clean, multiplier), isTrivial: false };
}
