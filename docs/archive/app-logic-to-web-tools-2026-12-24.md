# De las apps Android a las herramientas web — lectura descriptiva (24-dic-2026)

**Método:** lectura descriptiva de `D:\1. APPS ANDROID`: inventario de carpetas, fuentes Kotlin/Dart/JSON y lectura de los archivos de lógica clave. No se modificó ninguna app. Se portó únicamente lógica y datos que podían mejorar la herramienta gratuita sin copiar la app ni inventar resultados.

## 1. Qué hay en `D:\1. APPS ANDROID`

| App / carpeta | Fuente principal leída | Lógica aprovechable | Estado en la web |
|---|---|---|---|
| `astralchart` (Natal Chart) | `PlanetaryCalculator.kt`, `HouseCalculator.kt`, `WorldCities.kt`, `VedicCalculator.kt`, `PredictiveCalculator.kt` | Elementos orbitales keplerianos JPL J2000; Luna con términos Meeus/ELP (aprox. 0,3–0,5°); GMST; fórmula de Ascendente y Medio Cielo; 10 sistemas de casas; 321 ciudades con lat/lon/zona IANA. Incluye vector de prueba verificado en `HouseCalculator.kt`. | **Portado** a `js/astro-core.js` + `js/world-cities.js`; usado por `tools/astrology-sign-calculator.html` y por las herramientas atómicas `full-birth-chart`, `rising-sign-calculator`, `moon-sign-calculator`. Casas/aspectos/tránsitos siguen siendo ventaja de la app. |
| `Magickal Seals Generator` (Chaos Sigil Maker) | `SealsLogic.kt`, `SigilGeometry.kt`, `LetterComposer.kt` | `processIntent`: quita vocales y repetidas antes de transliterar; opción `yAsVowel`; métodos WHEEL/MANTRA/SATOR; geometría única para pantalla/PNG/SVG; 7 kameas; alfabetos latino/hebreo/árabe/cirílico/griego/rúnico/egipcio. | **Parcial**: `tools/sigil-generator.html` gana la opción “Y como vocal” (misma semántica), grosor de línea y export PNG 1200 px además de SVG. Los alfabetos y kameas siguen en la app (argumento de venta). |
| `zenercards` (ESP Test) | `PsiStats.kt`, `TrainingScreen.kt`, `PsiViewModel.kt` | p exacta binomial a una cola, z-score, CDF normal (Abramowitz-Stegun), percentil, Cohen's h, `syncScore`, sesiones de 25, historial. | **Portado** a `js/zener-trainer.js`: z, percentil, Cohen's h, resumen agregado de sesiones; se corrigió un bug previo que mezclaba ensayos sueltos con sesiones en el historial. |
| `Lunar_app_final` (Moon Phases) | `LunarDataEngine.kt`, `LunarEventCalculator.kt`, `CelestialEventsEngine.kt`, `LunarStats.kt`, `MoonSignLore.kt` | Motor lunar extenso, eventos, mansiones, lore y estadísticas. | **Pendiente** de portar a `tools/lunar-phase.html`, `moon-phase-calendar.html` y `es/tools/...`: usar las longitudes Sol/Luna de `astro-core.js` para fases más finas y eventos. |
| `Ichingoracle` | `HexagramData.kt`, `LineReadings.kt`, `AdviceTranslations.kt`, `IChingViewModel.kt` | 64 hexagramas con dictamen, imagen y líneas; lecturas por línea; historial. | **Pendiente**: enriquecer `tools/iching.html` / `iching-changing-lines.html` con texto de líneas; hoy la web da una lectura resumida. |
| `Unoficcial Rider Waite` | `TarotViewModel.kt`, `OracleEngine.kt`, `assets/tarot_data.json`, `LoreData.kt` | 78 cartas con datos, tiradas, motor de lectura local. | **Pendiente**: `tools/tarot-yes-no.html` y `celtic-cross.html` pueden adoptar las palabras clave de inversa y la lógica de tiradas. |
| `Norse_rune_oracle11` (VÖLVA) | `Rune.kt`, `RuneMultilingualSupport.kt`, `OracleViewModel.kt` | 24 runas del Futhark con significados, invertidas, tiradas, glosario. | **Pendiente** para `tools/viking-runes.html` y `rune-drawer.html` (la consulta `fehu rune meaning` ya impresiona sin clic). |
| `Ghost_Detector_FINAL` (NOCTEM) | `SensorDataCollector.kt`, `EVPViewModel.kt`, `WordBankEN.kt`, `EMFMapScreen.kt` | EVP, EMF, mapas, banco de palabras; no todo es replicable en web sin sensores. | Sin portar (requiere hardware); las herramientas web de EVP/spirit box son de ajuste, no de sensor. |
| `Goetic altar` (Goetia) | `assets/goetia/entities.json`, `PlanetaryTime.kt`, `IntentIndex.kt`, `SummoningMotorScreen.kt` | 72 entidades, horas planetarias, índice de intenciones, protocolo. | **Pendiente** para `tools/goetic-spirit-selector.html` y `planetary-hours.html` (ya tienen base; el archivo de 72 entidades es el siguiente candidato). |
| `DReammachine`, `luciddreamer`, `EerieRoads`, `ArcheoKit`, `UFOToolkitUfoHuntingTools`, `omnidice`, `dlers-app` | Inventario de estructura y archivos de entrada; no se leyó cada fuente completa | Inducción MILD/WBTB, diario, estadísticas, cuantum/RNG, clasificación IFO, etc. | **Pendiente** de lectura profunda; no se usó lógica no leída. |

## 2. Decisión de producto para las herramientas gratuitas

1. **La herramienta gratis debe resolver una cosa completa y comprobable** (p. ej. Big Three con Ascendente real), no una demo mutilada.
2. **La app vende lo que la web no puede dar bien:** persistencia, historial, offline real, carta completa con casas/aspectos/tránsitos, alfabetos y kameas, exportación, notificaciones.
3. **Precisión honesta:** no se dice “Swiss Ephemeris” si el motor es Kepleriano/ELP; se muestra el grado y la limitación (hora de nacimiento, ciudad).
4. **Prueba social verificable:** cada testimonio de herramienta es una reseña real de Google Play con autor, fecha y enlace (archivo `data/play-reviews-2026-12-24.json`). Si la app no tiene reseñas escritas (I Ching, Lucid Dream), no se inventa ninguna.

## 3. Portado y verificado hoy

- `js/astro-core.js`: Sol, Luna, oblicuidad, GMST, Ascendente/MC, conversión local→UTC con zona IANA (histórica vía `Intl`) y fallback de offset.
- **Test de regresión:** caso de `HouseCalculator.kt`, 1965-09-10 14:16 UTC+7 en Bangkok (13.7563 N, 100.5018 E) → ASC 281.6593°, MC 200.1663°, RAMC 198.6209°. Ejecutado: `true / true`.
- `tools/astrology-sign-calculator.html`: probado en navegador local con Bangkok: Sun Virgo 17°22′, Moon Pisces 8°07′, Ascendant Capricorn 11°40′, Midheaven Libra 20°10′.
- `tools/full-birth-chart.html` (motor atómico): probado con los mismos datos → Sol/Luna/Ascendente/MC y fase lunar correctos; guarda resumen e imprime.
- `js/world-cities.js`: 321 registros extraídos sin errores del `WorldCities.kt`.
- `js/zener-trainer.js`: sesión de 25 ensayos en navegador local → panel de resultados visible, z, percentil, Cohen's h y agregado de sesiones correctos (4/25: p=0,7660, z=−0,50, percentil 30,9%, h=−0,10).

## 4. Próximos candidatos (cuando se apruebe la siguiente pasada)

1. `LunarDataEngine.kt` → fases/eventos en `tools/lunar-phase.html` y `moon-phase-calendar.html`.
2. `Rune.kt` → glosario y significados por runa en `tools/viking-runes.html` (objetivo: `fehu rune meaning`).
3. `HexagramData.kt` + `LineReadings.kt` → texto por línea en `tools/iching-changing-lines.html`.
4. `entities.json` + `PlanetaryTime.kt` → selector de espíritu y horas planetarias con datos de la app.
5. `OracleEngine.kt` + `tarot_data.json` → palabras clave de inversa en `tools/tarot-yes-no.html` y `celtic-cross.html`.

*Nota de método: la lectura fue descriptiva y dirigida por archivos de lógica; no se ejecutaron las apps Android ni se modificó `D:\1. APPS ANDROID`.*
