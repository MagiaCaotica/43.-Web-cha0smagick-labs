/* AstroCore — motor astronómico compartido de las herramientas web.
 * Lógica portada de las apps Android de Cha0smagick Labs (24-dic-2026):
 *  - Luna: términos principales de Meeus/ELP-2000 usados en
 *    astralchart/domain/calculator/PlanetaryCalculator.kt (calculateMoonGeocentric).
 *  - Ascendente y Medio Cielo: fórmulas de
 *    astralchart/domain/calculator/HouseCalculator.kt (ascendantFor, midheavenFor, GMST).
 *  - Ciudades: data/local/WorldCities.kt -> js/world-cities.js.
 * No usa red ni dependencias. Precisión esperable: Sol ~0.01°, Luna ~0.3-0.5°,
 * Ascendente/MC dependen de hora, coordenadas y zona horaria (usar datos de nacimiento).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AstroCore = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DEG = Math.PI / 180;
  var SIGNS = [
    { name: 'Aries', element: 'Fire', modality: 'Cardinal', ruler: 'Mars', dates: 'Mar 21 - Apr 19' },
    { name: 'Taurus', element: 'Earth', modality: 'Fixed', ruler: 'Venus', dates: 'Apr 20 - May 20' },
    { name: 'Gemini', element: 'Air', modality: 'Mutable', ruler: 'Mercury', dates: 'May 21 - Jun 20' },
    { name: 'Cancer', element: 'Water', modality: 'Cardinal', ruler: 'Moon', dates: 'Jun 21 - Jul 22' },
    { name: 'Leo', element: 'Fire', modality: 'Fixed', ruler: 'Sun', dates: 'Jul 23 - Aug 22' },
    { name: 'Virgo', element: 'Earth', modality: 'Mutable', ruler: 'Mercury', dates: 'Aug 23 - Sep 22' },
    { name: 'Libra', element: 'Air', modality: 'Cardinal', ruler: 'Venus', dates: 'Sep 23 - Oct 22' },
    { name: 'Scorpio', element: 'Water', modality: 'Fixed', ruler: 'Pluto', dates: 'Oct 23 - Nov 21' },
    { name: 'Sagittarius', element: 'Fire', modality: 'Mutable', ruler: 'Jupiter', dates: 'Nov 22 - Dec 21' },
    { name: 'Capricorn', element: 'Earth', modality: 'Cardinal', ruler: 'Saturn', dates: 'Dec 22 - Jan 19' },
    { name: 'Aquarius', element: 'Air', modality: 'Fixed', ruler: 'Uranus', dates: 'Jan 20 - Feb 18' },
    { name: 'Pisces', element: 'Water', modality: 'Mutable', ruler: 'Neptune', dates: 'Feb 19 - Mar 20' }
  ];
  function norm360(d) { return ((d % 360) + 360) % 360; }
  function rad(d) { return d * DEG; }
  function julianDay(date) { return date.getTime() / 86400000 + 2440587.5; }
  function centuries(jd) { return (jd - 2451545.0) / 36525.0; }
  function sunLongitude(jd) {
    var T = centuries(jd);
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = rad(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
            (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
            0.000289 * Math.sin(3 * M);
    var omega = rad(125.04 - 1934.136 * T);
    return norm360(L0 + C - 0.00569 - 0.00478 * Math.sin(omega));
  }
  function moonLongitude(jd) {
    var T = centuries(jd);
    var Lm = rad(norm360(218.3164591 + 481267.88134236 * T - 0.0013268 * T * T +
      Math.pow(T, 3) / 538841.0 - Math.pow(T, 4) / 65194000.0));
    var Ls = rad(norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T));
    var D = Lm - Ls;
    var M = rad(norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T));
    var Mp = rad(norm360(134.9634114 + 477198.8676313 * T + 0.0089970 * T * T +
      Math.pow(T, 3) / 69699.0 - Math.pow(T, 4) / 14712000.0));
    var F = rad(norm360(93.2720993 + 483202.0175233 * T - 0.0034029 * T * T -
      Math.pow(T, 3) / 3526000.0 + Math.pow(T, 4) / 863310000.0));
    var corrL = Math.sin(Mp) * 6.2889 +
      Math.sin(2 * F - 2 * D) * 1.2740 +
      Math.sin(2 * D) * 0.6583 +
      Math.sin(2 * Mp) * 0.2136 +
      Math.sin(M) * 0.1856 -
      Math.sin(F - 2 * D) * 0.1143 +
      Math.sin(Mp - 2 * D) * 0.0588 +
      Math.sin(2 * F) * 0.0572 +
      Math.sin(Mp - M) * 0.0533 +
      Math.sin(Mp + 2 * D) * 0.0458 +
      Math.sin(Mp + M) * 0.0409 +
      Math.sin(F + 2 * D) * 0.0347 +
      Math.sin(2 * Mp - M) * 0.0295 +
      Math.sin(F - 2 * Mp) * 0.0154;
    return norm360(Lm / DEG + corrL);
  }
  function meanObliquity(jd) { return 23.4392911 - 0.0130042 * centuries(jd); }
  function gmst(jd) {
    var d = jd - 2451545.0, T = d / 36525.0;
    return norm360(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T - Math.pow(T, 3) / 38710000.0);
  }
  function ascMc(jd, lat, lonEast) {
    var ramc = norm360(gmst(jd) + lonEast);
    var eps = meanObliquity(jd) * DEG;
    var phi = lat * DEG;
    var r = ramc * DEG;
    var asc = norm360(Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) / DEG);
    var mc = norm360(Math.atan2(Math.sin(r), Math.cos(r) * Math.cos(eps)) / DEG);
    return { asc: asc, mc: mc, ramc: ramc };
  }
  function signOf(lon) {
    var l = norm360(lon);
    var idx = Math.floor(l / 30) % 12;
    var deg = l - idx * 30;
    return { index: idx, name: SIGNS[idx].name, element: SIGNS[idx].element,
      modality: SIGNS[idx].modality, ruler: SIGNS[idx].ruler, degree: deg, longitude: l };
  }
  function fmtDeg(deg) {
    var d = Math.floor(deg), m = Math.round((deg - d) * 60);
    if (m === 60) { d += 1; m = 0; }
    return d + '°' + (m < 10 ? '0' : '') + m + '′';
  }
  // Offset (minutes east of UTC) that a timezone applies at a given UTC instant.
  function tzOffsetMinutes(tz, utcDate) {
    if (!tz || typeof Intl === 'undefined') return null;
    try {
      var dtf = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      var p = {};
      dtf.formatToParts(utcDate).forEach(function (x) { p[x.type] = x.value; });
      var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
      return Math.round((asUTC - Math.floor(utcDate.getTime() / 1000) * 1000) / 60000);
    } catch (e) { return null; }
  }
  function localToUTC(y, m, d, hh, mm, tz, fallbackOffsetHours) {
    var wall = Date.UTC(y, m - 1, d, hh, mm, 0);
    if (tz) {
      var guess = wall;
      for (var i = 0; i < 3; i++) {
        var off = tzOffsetMinutes(tz, new Date(guess));
        if (off === null) break;
        guess = wall - off * 60000;
      }
      if (tzOffsetMinutes(tz, new Date(guess)) !== null) return { utc: new Date(guess), offsetMinutes: (wall - guess) / 60000, tz: tz };
    }
    var offH = (typeof fallbackOffsetHours === 'number') ? fallbackOffsetHours : 0;
    return { utc: new Date(wall - offH * 3600000), offsetMinutes: offH * 60, tz: tz || ('UTC' + (offH >= 0 ? '+' : '') + offH) };
  }
  function parseDate(s) {
    var p = String(s || '').split('-');
    if (p.length !== 3) return null;
    var y = +p[0], m = +p[1], d = +p[2];
    if (!y || !m || !d) return null;
    return { y: y, m: m, d: d };
  }
  function normText(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
  function findCity(query, list) {
    if (!query) return null;
    var q = normText(query), cities = list || (typeof window !== 'undefined' && window.WORLD_CITIES) || [];
    if (!q) return null;
    var exact = null, starts = null, contains = null, country = null;
    for (var i = 0; i < cities.length; i++) {
      var c = cities[i], n = normText(c.n), label = normText(c.n + ', ' + c.c);
      if (n === q || label === q) { exact = c; break; }
      if (!starts && (n.indexOf(q) === 0 || label.indexOf(q) === 0)) starts = c;
      if (!contains && (n.indexOf(q) !== -1 || label.indexOf(q) !== -1)) contains = c;
      if (!country && normText(c.c) === q) country = c;
    }
    return exact || starts || contains || country;
  }
  function computeBigThree(opts) {
    opts = opts || {};
    var pd = parseDate(opts.date);
    if (!pd) return { error: 'Enter a valid birth date (YYYY-MM-DD).' };
    var tp = String(opts.time || '12:00').split(':');
    var hh = +tp[0], mm = +tp[1] || 0;
    if (isNaN(hh)) { hh = 12; mm = 0; }
    var city = opts.city || null;
    if (typeof opts.city === 'string') city = findCity(opts.city, opts.cities);
    var lat = opts.lat != null ? +opts.lat : city ? +city.lat : null;
    var lon = opts.lon != null ? +opts.lon : city ? +city.lon : null;
    var tz = opts.tz || (city && city.tz) || null;
    var offH = city && typeof city.off === 'number' ? city.off : 0;
    var local = localToUTC(pd.y, pd.m, pd.d, hh, mm, tz, offH);
    var jd = julianDay(local.utc);
    var sunLon = sunLongitude(jd), moonLon = moonLongitude(jd);
    var sun = signOf(sunLon), moon = signOf(moonLon);
    var asc = null, mc = null, ramc = null, hasPlace = lat != null && lon != null && !isNaN(lat) && !isNaN(lon);
    if (hasPlace) {
      var a = ascMc(jd, lat, lon);
      asc = signOf(a.asc); mc = signOf(a.mc); ramc = a.ramc;
    }
    return {
      utc: local.utc, offsetMinutes: local.offsetMinutes, tz: local.tz, julianDay: jd,
      sun: sun, moon: moon, asc: asc, mc: mc, ramc: ramc, hasPlace: hasPlace,
      city: city, lat: lat, lon: lon,
      phaseAngle: norm360(moonLon - sunLon)
    };
  }
  return {
    SIGNS: SIGNS, norm360: norm360, julianDay: julianDay, sunLongitude: sunLongitude,
    moonLongitude: moonLongitude, meanObliquity: meanObliquity, gmst: gmst,
    ascMc: ascMc, signOf: signOf, fmtDeg: fmtDeg, tzOffsetMinutes: tzOffsetMinutes,
    localToUTC: localToUTC, findCity: findCity, computeBigThree: computeBigThree
  };
}));
