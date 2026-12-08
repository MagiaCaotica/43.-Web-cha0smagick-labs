/* ========================================================================
   UTM ATTRIBUTION HELPER
   ------------------------------------------------------------------------
   Every outbound Play Store / Hotmart URL in this file is pre-tagged with
   utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=<slug> so GA4,
   Play Console and Hotmart can all attribute the sale back to this site.

   addUTM() lives in js/shared.js (plan 1.2.3 — single canonical definition).
   Runtime render code (app-render.js / conversion.js) delegates to
   window.addUTM; conversion.js also carries its own guarded copy so the
   7 book pages that omit shared.js stay self-sufficient.
   ======================================================================== */

const appsData = [
    {
        id: "psi-gym",
        name: "PSI GYM: Zener Cards & ESP",
        price: "$2.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagicklabs.zenercards&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_psi_gym",
        status: "available",
        description: "Train your intuition and extrasensory perception with professional Zener cards and advanced statistical tracking. 👁️",
        image: "assets/images/zener.webp",
        seo: {
            title: "PSI GYM: Zener Cards & ESP Training App | Intuition Trainer & Statistical ESP Testing for Android",
            description: "Download PSI GYM — the professional Zener card ESP training app for Android. Train your intuition with the classic 25-card deck, advanced statistical tracking, and multiple testing modes. The ultimate extrasensory perception trainer. Buy now — one-time purchase, no subscriptions.",
            keywords: "zener cards, esp training, psychic trainer, intuition app, extrasensory perception, parapsychology tool, psi training, remote viewing, clairvoyance practice, buy esoteric app, chaos magick app, psychic abilities, telepathy trainer, statistical ESP testing, zener card deck app"
        },
        screenshots: [
            "../assets/images/z1.webp",
            "../assets/images/z2.webp",
            "../assets/images/z3.webp"
        ],
        detailedDescription: `
            <h3>Can You Predict the Unknown? Unlock Your Latent Psychic Potential.</h3>
            <p>We all have gut feelings, but few know how to sharpen them into a reliable tool. <strong>PSI GYM</strong> is a professional-grade ESP (Extrasensory Perception) training environment designed to take intuition out of the realm of "luck" and into the realm of skill. Using the world-standard Zener card system—Circle, Cross, Waves, Square, and Star—this app provides a rigorous, distraction-free laboratory for your mind.</p>
            <p>Whether you are a student of parapsychology, a chaos magician working on gnosis, or simply curious about the limits of your consciousness, PSI GYM offers the data and the discipline you need to grow.</p>
            
            <h4>👁️ Professional ESP Training Features</h4>
            <ul>
                <li><strong>Classic Zener Card Engine:</strong> Practice with the iconic 25-card deck (5 of each symbol). Our algorithm ensures true randomness, providing a valid baseline for statistical testing.</li>
                <li><strong>Advanced Statistical Tracking:</strong> Don't just guess—measure. Track your hit rates, probability deviations, and historical performance to identify your "psychic streaks."</li>
                <li><strong>Multiple Training Modes:</strong> Choose between "Open Deck" for learning and "Blind Testing" for serious verification of your intuitive accuracy.</li>
                <li><strong>Minimalist Gnostic Interface:</strong> A clean, dark UI designed to minimize sensory interference and help you reach the focused state of mind necessary for ESP work.</li>
                <li><strong>100% Offline & Private:</strong> Your training data and results stay on your device. No cloud tracking, no accounts—just you and the cards.</li>
            </ul>
            
            <h4>📖 Who Is PSI GYM For?</h4>
            <ul>
                <li><strong>Psychic Seekers</strong> who want a structured way to practice clairvoyance and precognition.</li>
                <li><strong>Chaos Magicians</strong> using Zener cards as a tool for achieving and verifying altered states of consciousness (Gnosis).</li>
                <li><strong>Parapsychology Enthusiasts</strong> looking for a portable, accurate version of the famous Duke University experiments.</li>
            </ul>
            
            <h4>❓ Frequently Asked Questions</h4>
            <p><strong>Are Zener cards effective for training intuition?</strong><br>Yes. By isolating symbols and providing immediate feedback, Zener cards help you recognize the "feeling" of a correct intuitive hit versus a logical guess.</p>
            <p><strong>How does the statistical tracking work?</strong><br>The app compares your actual results against the mathematical probability of chance (20%). This allows you to see if you are performing consistently above the average.</p>
            <p><strong>Is this app suitable for beginners?</strong><br>Absolutely. PSI GYM is designed to be intuitive and easy to use, providing a professional environment for both beginners and advanced practitioners.</p>
            
            <h4>🌟 Why PSI GYM Is Your Essential Intuition Lab</h4>
            <ul>
                <li><strong>Scientific Foundation:</strong> Based on the proven methodology developed by Karl Zener and J.B. Rhine.</li>
                <li><strong>Mobile Laboratory:</strong> Turn any moment into a training session—commutes, breaks, or dedicated ritual time.</li>
                <li><strong>No Distractions:</strong> No ads, no social features, no fluff. Just pure psychic training.</li>
            </ul>
            
            <h3>The Portal to Your Intuition Is Open. Are You Ready to Enter?</h3>
            <p>Stop wondering if you have "the gift" and start training it. Download <strong>PSI GYM</strong> now and see what your mind is truly capable of. 👁️⚡</p>
        `
    },
    {
        id: "arcana-goetia",
        name: "Arcana Goetia: Ritual & Sigils",
        price: "$3.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagick.sigilgeneratorfinal&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_arcana_goetia",
        status: "available",
        description: "Command the 72 spirits of Solomon with precision sigils, lore, and guided rituals—all offline. 🗝️",
        image: "assets/images/GSG.webp",
        seo: {
            title: "Arcana Goetia: Ritual & Sigils | Goetic Grimoire & 72 Spirits Sigil Generator App for Android",
            description: "Download Arcana Goetia — the complete Goetic grimoire and sigil generator app for Android. Command the 72 spirits of Solomon with precision sigils, Lemegeton lore, planetary correspondences, and guided invocation. All offline, no subscriptions. Buy now.",
            keywords: "goetia app, solomon sigils, lemegeton grimoire, goetic magic, sigil generator, occult app, chaos magic, invocation, 72 spirits, ritual tool, buy esoteric, android occult app, chaos magick app, digital sigil, goetic grimoire, planetary magic, solomonic tradition"
        },
        screenshots: [
            "../assets/images/go1.webp",
            "../assets/images/go2.webp",
            "../assets/images/go3.webp"
        ],
        detailedDescription: `
            <h3>What If You Could Command the 72 Spirits of Solomon from Your Pocket?</h3>
            <p>Every occult practitioner knows the frustration: grimoires buried in archaic language, sigils that take hours to draw by hand, and no reliable way to access the wisdom of the Goetia when you need it most. <strong>Arcana Goetia</strong> shatters those barriers. It is the first digital grimoire that puts the complete Lemegeton—sigils, hierarchies, planetary correspondences, and invocation guides—directly into your hands, ready to use at the speed of thought.</p>
            <p>Whether you are a seasoned chaos magician or an initiate taking your first steps into Solomonic tradition, this app is your ritual engine. No internet required. No clutter. Just pure, focused power.</p>
            
            <h4>🔮 Key Features That Set Arcana Goetia Apart</h4>
            <ul>
                <li><strong>Goetic Sigil Generator:</strong> Generate razor-sharp, customizable sigils for all 72 spirits of Solomon in seconds. Each sigil is mathematically precise and ready for charging, banishing, or integrating into talismanic work.</li>
                <li><strong>Complete Lore Grimoire:</strong> Explore an exhaustive database of each spirit—rank, planetary hour, elemental correspondence, Psalm verses for evocation, and historical context sourced directly from the Lesser Key of Solomon.</li>
                <li><strong>Built-in Invocation Guidance:</strong> Structured ritual frameworks help both beginners and adepts navigate evocation with respect, safety, and laser-focused intent. No more guesswork.</li>
                <li><strong>Minimalist Altar Interface:</strong> A dark, immersive visual environment designed to hold your concentration during ritual. No distractions. No ads. Just you and the sigil.</li>
                <li><strong>100% Offline:</strong> Your entire digital grimoire travels with you—no Wi-Fi, no data, no excuses. Perfect for remote ritual work or travel.</li>
            </ul>
            
            <h4>📖 Who Is Arcana Goetia For?</h4>
            <ul>
                <li><strong>Chaos Magicians</strong> who want rapid, aesthetic sigil tools that bridge technology with traditional practice.</li>
                <li><strong>Solomonic Practitioners</strong> seeking a portable, accurate reference to the 72 spirits, their seals, and their correspondences.</li>
                <li><strong>Occult Beginners</strong> who need a safe, guided entry into Goetic magic without the overwhelm of archaic texts.</li>
            </ul>
            
            <h4>❓ Frequently Asked Questions</h4>
            <p><strong>Is this app suitable for beginners?</strong><br>Yes. The app includes structured guidance and safety protocols for those new to Goetic magic, while offering enough depth for advanced practitioners.</p>
            <p><strong>Does it require an internet connection?</strong><br>No. All content—sigil generator, grimoire, and guides—works completely offline. Your practice stays private.</p>
            <p><strong>Are the sigils historically accurate?</strong><br>Absolutely. Every seal is sourced from the most authoritative Solomonic texts and rendered with precision for ritual use.</p>
            
            <h4>🌟 Why Arcana Goetia Is the Goetic App You Need</h4>
            <ul>
                <li><strong>Historical Fidelity:</strong> Every correspondence, rank, and seal is verified against canonical Solomonic grimoires—no fluff, no invention.</li>
                <li><strong>Built for Modern Practice:</strong> Rapid sigil generation and intuitive navigation mean you spend less time searching and more time doing.</li>
                <li><strong>Always Expanding:</strong> We continuously add spirits, ritual tools, and reference material based on practitioner feedback.</li>
                <li><strong>Your Privacy Matters:</strong> No accounts, no tracking, no cloud. Everything stays on your device.</li>
            </ul>
            
            <h3>Your Digital Gateway to the Goetia Awaits.</h3>
            <p>Stop wrestling with PDFs and faded photocopies. Download <strong>Arcana Goetia</strong> now and transform your phone into a temple of ancient wisdom. 🗝️</p>
        `
    },
    {
        id: "norse-rune-oracle",
        name: "Norse Rune Oracle",
        price: "$3.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.japps.norse_oracle&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_norse_rune_oracle",
        onlineUrl: "https://www.magiadelcaospractica.com/2024/09/Descubre%20el%20Oraculo%20Runico%20Vikingo%20Online%20Gratis.html",
        status: "available",
        description: "Unlock Viking wisdom with 12+ rune spreads for love, wealth, protection, and daily guidance. 🔮",
        image: "assets/images/norse-rune.webp",
        seo: {
            title: "Norse Rune Oracle: Elder Futhark Rune Reading & Divination App | 12+ Spreads for Android",
            description: "Download Norse Rune Oracle — accurate Elder Futhark rune readings on Android. 12+ spreads for love, wealth, protection & daily guidance. Authentic Viking divination app with complete rune library. Offline, private, one-time purchase. Buy now.",
            keywords: "norse runes, viking runes, rune reading app, elder futhark, divination, rune oracle, viking wisdom, spiritual guidance, norse divination, buy esoteric, chaos magick app, android occult app, rune casting, futhark readings"
        },
        screenshots: [
            "../assets/images/nr1.webp",
            "../assets/images/nr2.webp",
            "../assets/images/nr3.webp",
            "../assets/images/nr4.webp"
        ],
        detailedDescription: `
            <h2>What Is Norse Rune Oracle? The Elder Futhark Divination App for Android</h2>
            <p>Every day you face decisions — about love, money, career, your path forward. The <strong>Norse Rune Oracle</strong> puts a thousand years of Viking wisdom in your hand, delivering clarity in seconds. Whether you are a seasoned rune reader or picking up a rune stone for the first time, this app transforms your phone into a living oracle powered by the 24 Elder Futhark runes. Thousands of users already get daily guidance.</p>
            
            <h2>Key Features for Real Guidance</h2>
            <ul>
                <li><strong>Daily Rune Inspiration:</strong> Pull a Rune of the Day every morning and receive instant cosmic guidance. Start each day with purpose and clarity.</li>
                <li><strong>12+ Advanced Casting Spreads:</strong> Odin's Rune for quick answers, The Three Norns for past-present-future, Love Reading for relationships, Wealth Cast (Fehu) for abundance, Protection Cast (Algiz) for boundaries, Luck Cast (Gebo) for opportunities. Plus The Vision, Five Paths, and St. Andrew's Cross.</li>
                <li><strong>Intention-Focused Readings:</strong> Write your question, set your intent, and receive a deeply personal, accurate interpretation every time.</li>
                <li><strong>Complete Elder Futhark Library:</strong> Master all 24 runes with detailed profiles covering historical meaning, symbolic interpretation, upright and reversed positions, and practical applications.</li>
                <li><strong>Immersive Norse Atmosphere:</strong> Elegant animations, dark mystical interface, and atmospheric sound design that transports you to a Viking-age grove.</li>
            </ul>
            
            <h2>Who Is the Norse Rune Oracle For?</h2>
            <ul>
                <li><strong>Beginners</strong> who want a guided, intuitive introduction to rune divination.</li>
                <li><strong>Experienced Readers</strong> looking for a portable, feature-rich casting tool with multiple spreads.</li>
                <li><strong>Spiritual Seekers</strong> who want daily guidance and deeper connection to Norse tradition.</li>
            </ul>
            
            <h2>Technical Specifications</h2>
            <ul>
                <li>24 Elder Futhark runes with full interpretations</li>
                <li>12+ professional casting spreads</li>
                <li>Intention-based reading algorithm</li>
                <li>Reading history stored locally on device</li>
                <li>Fully offline — no internet required</li>
                <li>Zero ads, zero trackers, zero data collection</li>
                <li>Android 6.0+ | One-time purchase — $3.99 USD</li>
            </ul>
            
            <h2>Frequently Asked Questions</h2>
            <p><strong>Do I need prior knowledge of runes to use this app?</strong><br>Not at all. The app includes a complete rune library and guided interpretations, perfect for beginners while offering depth for experts.</p>
            <p><strong>Can I use it for specific questions about love or money?</strong><br>Yes. The app features dedicated spreads for relationships, wealth, protection, and luck.</p>
            <p><strong>Is my reading history private?</strong><br>Absolutely. All readings are stored locally on your device. No accounts, no cloud, no data collection.</p>
            <p><strong>Does the app work offline?</strong><br>Yes. All features work without an internet connection. Your practice stays private and always accessible.</p>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p>Download <strong>Norse Rune Oracle</strong> now for a single payment of <strong>$3.99 USD</strong>. No subscriptions, no in-app purchases. The runes are calling. Will you answer?</p>
        `
    },
    {
        id: "lunar-phase-calculator",
        name: "Lunar Phase Calculator",
        price: "$3.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.lunarapp.app&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_lunar_phase_calculator",
        status: "available",
        description: "Track moon phases for magic, wellness, and biodynamic gardening with stunning real-time visuals. 🌕",
        image: "assets/images/lunar-phase.webp",
        seo: {
            title: "Lunar Phase Calculator: Moon Phases for Magic, Gardening & Wellness | Android Moon App",
            description: "Download Lunar Phase Calculator — the complete moon phase app for Android. Track lunar cycles for magic rituals, biodynamic gardening, wellness timing, and astronomy. Precision data, guided rituals, stunning live visualization. Offline, private, one-time purchase. Buy now.",
            keywords: "lunar phase calculator, moon phases, moon magic, biodynamic gardening, moon calendar, astrology app, wellness, ritual timing, lunar data, lunar magic app, buy esoteric, android occult app, moon tracker, lunar cycle app"
        },
        screenshots: [
            "../assets/images/moon1.webp",
            "../assets/images/moon2.webp",
            "../assets/images/moon3.webp"
        ],
        detailedDescription: `
            <h2>Are You Living in Sync with the Moon? Start Today.</h2>
            <p>The <strong>Lunar Phase Calculator</strong> is the only Android app that seamlessly integrates <strong>astronomical precision, biodynamic gardening, wellness timing, and lunar magic</strong> in one stunning, precision-crafted tool. Whether you are planning a ritual, planting a garden, scheduling a haircut, or simply wanting to feel more connected to the cosmos, this app gives you the exact data and guidance you need—when you need it.</p>
            <p>Powered by Jetpack Compose for a silky-smooth experience, the Lunar Phase Calculator delivers real-time lunar data with breathtaking visuals. Join thousands of users who have already aligned their lives with the moon.</p>
            
            <h2>Key Features</h2>
            <ul>
                <li><strong>Wellness Timing:</strong> Know the best lunar phases for haircuts, skincare, detox, and nutrition. Your body responds to the moon—work with it.</li>
                <li><strong>Precision Astronomy:</strong> Track moonrise, moonset, Earth-Moon distance, and upcoming New Moon / Full Moon dates with millimeter accuracy.</li>
                <li><strong>Biodynamic Gardening:</strong> Plant, transplant, prune, and harvest at the optimal lunar moment. Healthier plants, bigger yields.</li>
                <li><strong>Lunar Magic & Rituals:</strong> Each phase carries unique energy. Guided rituals for manifestation (New Moon), reflection (Full Moon), release (Waning), and intention-setting (Waxing).</li>
                <li><strong>Live Visualization:</strong> Watch the current phase animate in real time with a clean, modern Jetpack Compose interface.</li>
            </ul>
            
            <h2>Who Needs the Lunar Phase Calculator?</h2>
            <ul>
                <li><strong>Witches & Magical Practitioners</strong> who time rituals and spellwork to lunar phases for maximum energetic alignment.</li>
                <li><strong>Biodynamic Gardeners</strong> who follow lunar principles for healthier, more abundant crops.</li>
                <li><strong>Wellness Enthusiasts</strong> who want to sync self-care routines with natural cycles.</li>
                <li><strong>Astronomy Lovers</strong> who need accurate lunar data at a glance.</li>
            </ul>
            
            <h2>Technical Specifications</h2>
            <ul>
                <li>High-precision astronomical calculation engine</li>
                <li>Jetpack Compose UI with real-time phase animation</li>
                <li>Fully offline — no internet required</li>
                <li>Zero trackers, zero ads, zero data collection</li>
                <li>Android 6.0+ | Lightweight (~15MB)</li>
                <li>One-time purchase — $3.99 USD | No subscriptions</li>
            </ul>
            
            <h2>Frequently Asked Questions</h2>
            <p><strong>How accurate is the lunar data?</strong><br>Extremely. Our app uses precise astronomical algorithms to calculate moonrise, moonset, phase percentage, and Earth-Moon distance with professional-grade accuracy matching NASA ephemeris.</p>
            <p><strong>Can this app help me with gardening?</strong><br>Absolutely. The biodynamic gardening module provides phase-specific recommendations for planting, transplanting, pruning, and harvesting based on lunar cycles.</p>
            <p><strong>Is it suitable for magical practice?</strong><br>Yes. The Lunar Magic section includes phase meanings and guided rituals for manifestation, reflection, and energetic release.</p>
            <p><strong>Does it work offline?</strong><br>Yes. All data is calculated locally on your device. No internet connection required.</p>
            
            <h2>Why Lunar Phase Calculator Is the Moon App You Will Keep</h2>
            <ul>
                <li><strong>All-in-One:</strong> Astronomy, wellness, gardening, and magic—no need for four separate apps.</li>
                <li><strong>Beautiful & Fast:</strong> Modern Compose UI with smooth animations and real-time visualization.</li>
                <li><strong>Works Offline:</strong> All data calculated locally. No internet, no ads, no tracking.</li>
                <li><strong>Privacy First:</strong> No accounts, no cloud sync, no data collection. Your lunar practice is yours alone.</li>
            </ul>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p>Download the <strong>Lunar Phase Calculator</strong> now for a single payment of <strong>$3.99 USD</strong>. No subscriptions, no in-app purchases. Start living in harmony with the cosmos today.</p>
        `
    },
    {
        id: "iching-oracle",
        name: "I Ching Oracle",
        price: "$3.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.app.ichingoracle&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_iching_oracle",
        onlineUrl: "https://www.magiadelcaospractica.com/2024/09/software-de-i-ching-gratuito-online.html",
        status: "available",
        description: "Cast the I Ching with an authentic three-coin algorithm. 64 hexagrams, multilingual, and totally private. 📜",
        image: "assets/images/iching.webp",
        seo: {
            title: "I Ching Oracle: Book of Changes & Chinese Divination App | 64 Hexagrams for Android",
            description: "Download I Ching Oracle — the most authentic Book of Changes app for Android. Cast with the traditional three-coin method, explore all 64 hexagrams with full interpretations, track reading history. 5 languages, offline, private. One-time purchase. Buy now.",
            keywords: "i ching, book of changes, i ching app, chinese oracle, hexagram, divination app, taoist philosophy, three coin method, digital oracle, buy esoteric, android occult app, chaos magick, i ching hexagrams, yin yang oracle"
        },
        screenshots: [
            "../assets/images/ching1.webp",
            "../assets/images/ching2.webp",
            "../assets/images/ching3.webp",
            "../assets/images/ching4.webp"
        ],
        detailedDescription: `
            <h2>What Is I Ching Oracle? The Ancient Book of Changes Reimagined for Android</h2>
            <p>For over three millennia, the <strong>I Ching (Book of Changes)</strong> has been the definitive oracle of Chinese philosophy — a system of wisdom consulted by emperors, strategists, and seekers facing life's deepest questions. Every hexagram is a constellation of wisdom, revealing where you are, where you are heading, and how to navigate the change that is always present. <strong>I Ching Oracle</strong> brings this ancient Chinese divination system to life with a state-of-the-art simulation of the traditional three-coin method, a complete library of all 64 hexagrams, and a beautiful, distraction-free interface built with Jetpack Compose.</p>
            
            <h2>How the I Ching Oracle Works</h2>
            <p>Cast your question and our advanced logic engine simulates the three-coin method exactly as it has been practiced for millennia. Each of the six lines is calculated as Yin or Yang, old or young, building your Original Hexagram line by line. If changing lines appear, the app automatically generates the Transformed Hexagram — showing you not only your current situation but the direction of change itself. No guesswork. No ambiguity. Just the ancient oracle, faithfully rendered in code.</p>
            
            <h2>Key Features</h2>
            <ul>
                <li><strong>64 Complete Hexagrams:</strong> Every symbol with its full meaning, judgment, and line-by-line interpretation drawn from classical sources.</li>
                <li><strong>Authentic Three-Coin Algorithm:</strong> Strictly faithful to tradition — each cast is mathematically accurate and spiritually meaningful.</li>
                <li><strong>Reading History:</strong> All readings saved locally on your device. Revisit past consultations and track your growth over time.</li>
                <li><strong>Built-in Learning Guide:</strong> New to the I Ching? The app includes a complete educational section covering hexagrams, lines, and interpretation.</li>
                <li><strong>Multilingual Support:</strong> Fully available in English, Spanish, French, German, and Italian.</li>
                <li><strong>Total Privacy:</strong> Every query stays on your device. No accounts, no cloud, no tracking.</li>
            </ul>
            
            <h2>Who Is the I Ching Oracle For?</h2>
            <ul>
                <li><strong>Spiritual Seekers</strong> looking for daily guidance and deeper connection to Taoist philosophy.</li>
                <li><strong>Divination Practitioners</strong> who need an accurate, traditional casting method in digital form.</li>
                <li><strong>Philosophers & Meditators</strong> who use hexagrams as contemplative tools for self-reflection.</li>
                <li><strong>Chaos Magicians</strong> who integrate the I Ching into sigil work and paradigm-shifting practices.</li>
            </ul>
            
            <h2>Technical Specifications</h2>
            <ul>
                <li>Mathematically faithful three-coin simulation engine</li>
                <li>Jetpack Compose UI — minimal, elegant, fluid</li>
                <li>Fully offline — no internet required</li>
                <li>5 languages: EN, ES, FR, DE, IT</li>
                <li>Zero trackers, zero ads, zero data collection</li>
                <li>Android 6.0+ | One-time purchase — $3.99 USD</li>
            </ul>
            
            <h2>Frequently Asked Questions</h2>
            <p><strong>How is the hexagram generated?</strong><br>The app uses a precise digital simulation of the traditional three-coin method. Each line is calculated individually for an authentic, randomized result every time.</p>
            <p><strong>Can I save and revisit my readings?</strong><br>Yes. Complete reading history is stored privately on your device. Review past hexagrams and reflections whenever you wish.</p>
            <p><strong>Do I need prior knowledge of the I Ching?</strong><br>Not at all. The app includes a full educational guide explaining hexagrams, changing lines, and interpretation — perfect for beginners.</p>
            <p><strong>Does the app work offline?</strong><br>Yes. All features work without an internet connection. Your practice stays private and always accessible.</p>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p>Download <strong>I Ching Oracle</strong> now for a single payment of <strong>$3.99 USD</strong>. No subscriptions, no in-app purchases, no recurring fees. The answer is already within you — let the I Ching reveal it.</p>
        `
    },
    {
        id: "chaos-sigil-generator",
        name: "Magick Chaos Sigil Generator",
        price: "$3.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.app.goetiansealsgeneratorapp&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_chaos_sigil_generator",
        onlineUrl: "https://www.magiadelcaospractica.com/2024/09/Generador%20de%20Sigilos%20Goeticos%20Online%20Gratuito.html",
        status: "available",
        description: "Encode your Will into unique cryptographic sigils using ancient alphabets and planetary magic squares. ⚡",
        image: "assets/images/chaos-sigil.webp",
        seo: {
            title: "Magick Chaos Sigil Generator: Cryptographic Sigil Tool | 6 Alphabets & Planetary Kameas for Android",
            description: "Download Magick Chaos Sigil Generator — the ultimate chaos magick sigil app for Android. Create unique cryptographic sigils with 6 ancient alphabets (Runic, Egyptian, Hebrew, Arabic, Greek, Cyrillic) and 7 Planetary Kameas. Offline, private, one-time purchase. Buy now.",
            keywords: "chaos magick, sigil generator, austin osman spare, sigilization, cybermancy, cryptographic sigil, planetary kameas, occult app, technomancy, sigil maker, digital sigil generator, buy esoteric, android occult app, chaos magick app, sigil engine"
        },
        screenshots: [
            "../assets/images/msg1.webp",
            "../assets/images/msg2.webp",
            "../assets/images/msg3.webp",
            "../assets/images/msg4.webp"
        ],
        detailedDescription: `
            <h2>What Is Magick Chaos Sigil Generator? The Ultimate Digital Sigil Engine</h2>
            <p>Every act of magick begins with a single step: encoding your desire into a symbol so potent that the universe has no choice but to respond. The <strong>Magick Chaos Sigil Generator</strong> (also known as Chaos Sigilizer) is the most advanced digital sigil engine ever created — a cybernetic ritual tool that fuses the esoteric techniques of <strong>Austin Osman Spare</strong> with cryptographic entropy and ancient occult alphabets. Your phone becomes a black mirror. The code becomes your spell. The result is pure magick. This is not a drawing app. This is a ritual engine.</p>
            
            <h2>What Makes This Sigil Generator Different?</h2>
            <p>Unlike basic sigil makers, the Chaos Sigil Generator uses cryptographic entropy derived from your own written intention to generate unique sacred geometries. Because true randomness is sourced from your input, every sigil created is a mathematical anomaly — a one-of-a-kind manifestation of your Will that can never be replicated. Combined with support for 6 ancient alphabets and 7 Planetary Kameas, this is the most powerful mobile sigil tool available on Android.</p>
            
            <h2>Key Features for the Modern Occultist</h2>
            <ul>
                <li><strong>Advanced Sigil Creation:</strong> Transform any intention into a visual sigil using multiple tracing methods, including Wheel and Mantra styles. The algorithm handles geometry so you can focus on intent.</li>
                <li><strong>6 Ancient Occult Alphabets:</strong> Infuse your sigils with historical power — Runic (Futhark), Egyptian Hieroglyphs, Hebrew, Arabic, Greek, and Cyrillic. Each alphabet carries its own vibrational signature.</li>
                <li><strong>Planetary Kameas (Magic Squares):</strong> Structure your sigil within the astrological power of Saturn, Jupiter, Mars, Sun, Venus, Mercury, or the Moon to align with specific cosmic forces.</li>
                <li><strong>Cryptographic Entropy Engine:</strong> True randomization based on your input ensures every sigil is a unique chaotic creation — perfect for cybermancy and chaos magick.</li>
                <li><strong>Visual Flash Ritual:</strong> Seal your sigil with a one-click gnostic burst and save it directly to your gallery. The ritual is complete.</li>
                <li><strong>Ritual Environment UI:</strong> Celestial Gold vectors on Deep Obsidian background — designed to hold gnosis without distraction.</li>
            </ul>
            
            <h2>Who Is This For?</h2>
            <ul>
                <li><strong>Chaos Magicians</strong> practicing sigilization, cybermancy, and thought-form creation.</li>
                <li><strong>Witches & Occultists</strong> who want to combine traditional alphabets with modern cryptographic power.</li>
                <li><strong>Technomancers</strong> who see the screen as a portal and code as a spell.</li>
            </ul>
            
            <h2>Technical Specifications</h2>
            <ul>
                <li>Cryptographic entropy sigil generation engine</li>
                <li>6 ancient alphabets + 7 planetary Kameas</li>
                <li>Multiple tracing methods (Wheel, Mantra, etc.)</li>
                <li>Visual flash ritual for gnostic charging</li>
                <li>5 languages: EN, ES, DE, IT, FR</li>
                <li>Fully offline — all processing on-device</li>
                <li>Zero trackers, zero ads, zero data collection</li>
                <li>Android 6.0+ | One-time purchase — $3.99 USD</li>
            </ul>
            
            <h2>Frequently Asked Questions</h2>
            <p><strong>How is the sigil generated?</strong><br>You write your intention. The app uses cryptographic entropy derived from your text to create a unique geometric seal. Every sigil is mathematically one-of-a-kind.</p>
            <p><strong>Can I use traditional occult alphabets?</strong><br>Yes. The app supports Runic, Egyptian Hieroglyphs, Hebrew, Arabic, Greek, and Cyrillic scripts.</p>
            <p><strong>What are Planetary Kameas?</strong><br>They are magic squares associated with the seven classical planets. Integrating them aligns your sigil with specific astrological energies.</p>
            <p><strong>Is this suitable for beginners?</strong><br>Absolutely. The interface is intuitive and tutorials are included in multiple languages.</p>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p>Download the <strong>Magick Chaos Sigil Generator</strong> now for a single payment of <strong>$3.99 USD</strong>. No subscriptions, no in-app purchases. Encode your Will into reality today. Your screen is the canvas. The code is the spell. The result is magick.</p>
        `
    },
    {
        id: "unofficial-rider-waite-tarot",
        name: "Unofficial Rider Waite Tarot",
        price: "$9.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagick.unofficialraiderwaite&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_rider_waite_tarot",
        status: "available",
        description: "Full Rider-Waite deck offline with 6 spreads, encyclopedia, and 7-language support. Your pocket tarot teacher. 🃏",
        image: "assets/images/tarotbutton.webp",
        seo: {
            title: "Unofficial Rider Waite Tarot: Offline Tarot Reader & Encyclopedia | 78 Cards, 6 Spreads, 7 Languages",
            description: "Download Unofficial Rider Waite Tarot — the complete offline tarot reader app for Android. Full 78-card Rider-Waite deck, 6 spreads, upright & reversed meanings, searchable encyclopedia, 7 languages. Private, no ads, one-time purchase. Buy now.",
            keywords: "rider waite tarot, tarot app, offline tarot, tarot reader, tarot encyclopedia, tarot spreads, celtic cross, divination app, tarot learning, tarot reading app, buy esoteric, android occult app, 78 cards, major arcana"
        },
        screenshots: [
            "../assets/images/ta1.webp",
            "../assets/images/ta2.webp",
            "../assets/images/ta3.webp"
        ],
        detailedDescription: `
            <h2>What Is Unofficial Rider Waite Tarot? Your Complete Offline Tarot Companion</h2>
            <p>The Rider-Waite deck is the most iconic tarot system in the world — a visual language of archetypes that has guided readers for over a century. The <strong>Unofficial Rider Waite Tarot</strong> brings every card, every symbol, and every spread to your device in a premium, offline experience designed for deep contemplation. No ads. No subscriptions. No internet required. Just you, the cards, and the wisdom they hold.</p>
            
            <h2>Complete Deck, Complete Wisdom</h2>
            <ul>
                <li><strong>Full 78-Card Rider-Waite Deck:</strong> Major Arcana and four suits — Cups, Pentacles, Swords, Wands. Every card rendered in high-quality illustration with names adapted to your language.</li>
                <li><strong>Upright & Reversed Meanings:</strong> Each card includes detailed upright and reversed interpretations, keywords, and symbolic breakdowns.</li>
                <li><strong>6 Professional Spreads:</strong> Card of the Day, Past-Present-Future, Grand Cross, Celtic Cross, and more. Enter a question and receive structured insights instantly.</li>
                <li><strong>Searchable Encyclopedia:</strong> Built-in tarot reference with fast search, cross-referenced symbolism, and multilingual terminology.</li>
                <li><strong>Reading History:</strong> Every reading saved locally. Revisit past spreads and track your growth over time.</li>
                <li><strong>Customizable Card Backs:</strong> Choose from multiple designs to personalize your experience.</li>
            </ul>
            
            <h2>Available in 7 Languages</h2>
            <p>English, Spanish, French, German, Italian, Hindi, and Chinese (EN/ES/FR/DE/IT/HI/ZH). Card names, explanations, and interface labels adapt to your language.</p>
            
            <h2>Who Is This Tarot App For?</h2>
            <ul>
                <li><strong>Tarot Beginners</strong> who want to learn the Rider-Waite system with clear meanings and guided spreads.</li>
                <li><strong>Experienced Readers</strong> who need a reliable, portable deck with multiple spread options.</li>
                <li><strong>Multilingual Seekers</strong> who want to study tarot across languages.</li>
            </ul>
            
            <h2>Technical Specifications</h2>
            <ul>
                <li>Full 78-card Rider-Waite deck</li>
                <li>6 professional spread layouts</li>
                <li>7 language translations</li>
                <li>Searchable encyclopedia with cross-referenced symbolism</li>
                <li>Fully offline — no internet required</li>
                <li>Zero ads, zero trackers, zero data collection</li>
                <li>Android 6.0+ | One-time purchase — $9.99 USD</li>
            </ul>
            
            <h2>Frequently Asked Questions</h2>
            <p><strong>Does this app require an internet connection?</strong><br>No. The entire deck, encyclopedia, and all features work completely offline. Your practice stays private.</p>
            <p><strong>What spreads are available?</strong><br>The app includes Card of the Day, Past-Present-Future, Grand Cross, and Celtic Cross, among others.</p>
            <p><strong>Can I save my readings?</strong><br>Yes. All readings are saved to your local history for later reflection.</p>
            <p><strong>Is this the official Rider-Waite deck?</strong><br>This is an unofficial tribute featuring high-quality illustrations inspired by the Rider-Waite tradition.</p>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p>Download the <strong>Unofficial Rider Waite Tarot</strong> now for a single payment of <strong>$9.99 USD</strong>. No subscriptions, no in-app purchases. The cards are ready. Are you?</p>
        `
    },
    {
        id: "dream-machine",
        name: "Dream Machine: Lucid Dreaming",
        price: "$3.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagick.dreammachine&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_dream_machine",
        status: "available",
        description: "Master the art of lucid dreaming with induction protocols, dream journal, reality checks, and binaural beats. 🌙",
        image: "assets/images/lucid.png",
        seo: {
            title: "Dream Machine: Lucid Dreaming App | Induction, Journal & Binaural Beats for Android",
            description: "Download Dream Machine — the complete lucid dreaming training app for Android. Dream journal, reality checks, binaural beats, MILD/WILD induction protocols, and dream analytics. Offline, private, one-time purchase. Train your mind to wake within the dream. Buy now.",
            keywords: "lucid dreaming, dream machine, lucid dream app, dream journal, reality checks, binaural beats, dream induction, MILD technique, WILD technique, astral projection, oneironautics, dream recall, buy esoteric, chaos magick app, android occult app, cybermancy, dream magic"
        },
        screenshots: [],
        detailedDescription: `
            <h2>What Is Dream Machine? Your Complete Lucid Dreaming Training System</h2>
            <p>Every night, your mind builds entire universes while you sleep — worlds where you can fly, talk to archetypal beings, rehearse real-life skills, and explore the architecture of your own subconscious. Most people experience these wonders as passive observers. <strong>Dream Machine: Lucid Dreaming</strong> gives you the keys to the cockpit. This is a complete lucid dreaming training system designed to take you from zero to fully conscious dreamer using evidence-based induction protocols, intelligent dream journaling, and precision reality-check drills. Built for oneironauts, chaos magicians, and consciousness hackers.</p>
            
            <h2>Key Features for the Conscious Dreamer</h2>
            <ul>
                <li><strong>Intelligent Dream Journal:</strong> Log your dreams with a clean, fast interface designed for groggy 3 AM entries. Tag dreams by type, rate recall quality, and search history for recurring symbols.</li>
                <li><strong>Reality Check Drills:</strong> Customizable reality checks — nose pinch, hand inspection, digital clock reading. Random vibration prompts until checking reality becomes second nature.</li>
                <li><strong>Binaural Beats & Isochronic Tones:</strong> Scientifically calibrated frequencies for REM induction and theta-wave deepening. Built-in timer with fade-out.</li>
                <li><strong>MILD & WILD Induction Protocols:</strong> Step-by-step guides for the two most effective techniques. Customizable affirmation loops, visualization cues, and WBTB alarms.</li>
                <li><strong>Dream Statistics & Analytics:</strong> Track lucidity rate, recall percentage, and induction success over time with clean data visualizations.</li>
                <li><strong>Lucid Dreaming Encyclopedia:</strong> Built-in reference covering incubation, stabilization, dream signs, and advanced practices.</li>
            </ul>
            
            <h2>Lucid Dreaming for Chaos Magicians</h2>
            <p>In Chaos Magick, the dream state is a primary vector for sigil firing, servitor communication, and astral temple work. Dream Machine provides the structure to turn every night into a magical working session.</p>
            
            <h2>Who Is Dream Machine For?</h2>
            <ul>
                <li><strong>Beginners</strong> who want a structured, science-backed path to their first lucid dream.</li>
                <li><strong>Experienced Lucid Dreamers</strong> looking for reliable journal, analytics, and induction automation.</li>
                <li><strong>Chaos Magicians & Cybermancers</strong> who use the dream state for sigil charging and astral projection.</li>
                <li><strong>Meditators & Consciousness Hackers</strong> exploring the boundaries of awareness.</li>
            </ul>
            
            <h2>Technical Specifications</h2>
            <ul>
                <li>Intelligent dream journal with tagging and search</li>
                <li>Customizable reality check system with vibration prompts</li>
                <li>Binaural beats + isochronic tones audio engine</li>
                <li>MILD, WILD, and WBTB protocol automation</li>
                <li>Dream statistics with visual analytics</li>
                <li>Fully offline — all features without internet</li>
                <li>Zero ads, zero trackers, zero data collection</li>
                <li>Android 6.0+ | One-time purchase — $3.99 USD</li>
            </ul>
            
            <h2>Frequently Asked Questions</h2>
            <p><strong>How long does it take to have a lucid dream?</strong><br>Most users report their first lucid dream within 1-3 weeks of consistent practice with regular journaling, reality checks, and MILD protocol.</p>
            <p><strong>Does the app work offline?</strong><br>Yes. All features work completely offline. Binaural beats audio is included locally.</p>
            <p><strong>Are binaural beats scientifically proven?</strong><br>Research suggests binaural beats in theta (4-8 Hz) and delta (1-4 Hz) ranges promote relaxation and sleep onset conducive to lucid dreaming.</p>
            <p><strong>Can I use this for astral projection?</strong><br>Many practitioners use the same induction protocols (WILD, WBTB) as gateways for out-of-body experiences.</p>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p>Download <strong>Dream Machine: Lucid Dreaming</strong> now for a single payment of <strong>$3.99 USD</strong>. No subscriptions, no in-app purchases. The gates of sleep are yours to command.</p>
        `
    },
    {
        id: "astral-lab",
        name: "Astral Lab: Natal Chart & Astrology",
        price: "$6.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagicklabs.astralchart&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_astral_lab",
        status: "available",
        description: "Professional natal charts, real-time transits & aspect grids — 100% offline with scientific-grade VSOP87/ELP-2000 precision. 🔮",
        image: "assets/images/astrallab.png",
        seo: {
            title: "Astral Lab: Natal Chart & Astrology App | VSOP87 Precision, Offline & Private for Android",
            description: "Download Astral Lab — the professional offline natal chart and astrology app for Android. VSOP87/ELP-2000 precision, real-time transits, advanced aspect grids, unlimited profiles. 100% offline, zero tracking, one-time purchase. Buy now.",
            keywords: "natal chart app, astrology app android, birth chart calculator, astral lab, horoscope app, transit tracker, aspect grid, offline astrology, private astrology, VSOP87, ELP-2000, professional astrology tool, natal chart generator, buy astrology app, chaos magick astrology"
        },
        screenshots: [],
        detailedDescription: `
            <h2>What Is Astral Lab? The Professional Offline Natal Chart & Astrology App</h2>
            <p><strong>Astral Lab</strong> is a powerful natal chart and astrology tool designed for professional astrologers and serious enthusiasts who refuse to compromise on precision. Unlike other astrology apps, Astral Lab runs <strong>100% offline</strong> — all complex mathematical calculations are performed directly on your device using scientific-grade VSOP87 and ELP-2000 algorithms, ensuring your data never leaves your phone.</p>
            
            <h2>Why Choose Astral Lab?</h2>
            <ul>
                <li><strong>Absolute Privacy (Offline):</strong> The app requires zero internet permission. Your birth data, location, and saved profiles never leave your phone. No tracking, no telemetry, no external servers.</li>
                <li><strong>Scientific Precision:</strong> Powered by high-accuracy VSOP87 and ELP-2000 algorithms. Planetary positions match NASA ephemerides perfectly.</li>
                <li><strong>One-Time Purchase:</strong> No monthly subscriptions. Astral Lab is a single purchase, completely ad-free, with all premium features unlocked from day one.</li>
                <li><strong>Modern Material 3 Interface:</strong> Premium, fluid user experience with smooth navigation, dynamic dark mode, and crisp visual aspect grids.</li>
            </ul>
            
            <h2>Key Features</h2>
            <ul>
                <li><strong>Instant Natal Charts:</strong> High-precision natal chart calculations for any date, time, and geographic location worldwide.</li>
                <li><strong>Real-Time Transits:</strong> Track current planetary movements and overlay them on any natal chart instantly.</li>
                <li><strong>Global Offline Database:</strong> Access thousands of cities with accurate historical timezone data — no GPS or mobile data required.</li>
                <li><strong>Advanced Aspect Grids:</strong> Complete, intuitive analysis of planetary relationships and angular distances.</li>
                <li><strong>Custom Profile Management:</strong> Save and manage unlimited natal charts for family, friends, or clients.</li>
            </ul>
            
            <h2>Who Is Astral Lab For?</h2>
            <ul>
                <li><strong>Professional Astrologers</strong> who need reliable, accurate chart calculations for client consultations.</li>
                <li><strong>Astrology Enthusiasts</strong> who want deep chart analysis without monthly subscription fees.</li>
                <li><strong>Privacy-Conscious Users</strong> who refuse to upload sensitive birth data to cloud servers.</li>
                <li><strong>Traveling Practitioners</strong> who need offline access in remote areas or during travel.</li>
            </ul>
            
            <h2>Technical Specifications</h2>
            <ul>
                <li>VSOP87 + ELP-2000 planetary calculations (NASA-grade precision)</li>
                <li>Complete aspect grid with orbs and angular relationships</li>
                <li>Real-time transit tracking and overlay</li>
                <li>Global city database with historical timezone data</li>
                <li>Unlimited profile storage</li>
                <li>100% offline — zero internet permissions required</li>
                <li>Zero ads, zero trackers, zero data collection</li>
                <li>Android 6.0+ | One-time purchase — $6.99 USD</li>
            </ul>
            
            <h2>Frequently Asked Questions</h2>
            <p><strong>Does Astral Lab require an internet connection?</strong><br>No. Astral Lab is designed to work 100% offline. The app requires zero internet permissions. All calculations happen on your device.</p>
            <p><strong>How accurate are the planetary positions?</strong><br>Astral Lab uses the same VSOP87 and ELP-2000 algorithms used by professional ephemeris software. Positions match NASA data perfectly.</p>
            <p><strong>Is there a subscription fee?</strong><br>No. Astral Lab is a one-time purchase at $6.99 USD. All features are unlocked permanently. No subscriptions, no in-app purchases.</p>
            <p><strong>Can I save charts for multiple people?</strong><br>Yes. Astral Lab supports unlimited profiles. Save charts for family, friends, or clients and switch between them instantly.</p>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p>Download <strong>Astral Lab</strong> now for a single payment of <strong>$6.99 USD</strong>. No subscriptions, no hidden fees. Take full control of your astrological work with a professional tool that respects your privacy.</p>
        `
    },
    {
        id: "eerieroads",
        name: "Eerie Roads: Mysterious Paths",
        price: "$9.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagicklabs.eerieroads&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_eerie_roads",
        status: "available",
        description: "Manifest your intentions on a real-world map. Generate chaos GPS coordinates, explore the unknown, and decode synchronicities. The #1 intention manifestation app for Android. 🗺️✨",
        image: "assets/images/eerieroads.png",
        seo: {
            title: "Eerie Roads: Intention Manifestation Map App | Chaos GPS Coordinates & Synchronicity Explorer for Android",
            description: "Download Eerie Roads — the powerful intention manifestation map app for Android. Set your will, generate chaos-driven GPS coordinates, navigate offline with OpenStreetMap, and decode synchronicities. The ultimate chaos magick GPS tool for reality hacking, urban exploration, and manifestation practice. Zero trackers, total privacy, one-time purchase.",
            keywords: "intention manifestation app, chaos GPS coordinates, synchronicity explorer, reality hacking app, manifest on map, chaos magick GPS, urban exploration app, entropy navigation, android occult app, buy esoteric app, technomancy tool, random GPS generator, intention map, offline navigation privacy, chaos magick android app, coordinate divination, sigil walking app, digital sorcery"
        },
        screenshots: [],
        detailedDescription: `
            <h2>What Is Eerie Roads? The First Intention-Driven Reality Navigation System</h2>
            <p><strong>Eerie Roads</strong> is a <strong>chaos magick manifestation tool</strong> that transforms the physical world into an interactive grid of synchronicity. Unlike conventional GPS navigation apps designed to take you from point A to point B, Eerie Roads generates <strong>entropy-driven GPS coordinates anchored to your intention</strong>, turning every journey into a ritual of discovery and every destination into a message from the universe.</p>
            <p>This is the world's first <strong>intention manifestation map</strong> — a reality-hacking compass that bridges the gap between will and world. You set the intent. Chaos generates the path. The synchronicities reveal the meaning.</p>

            <h2>How Eerie Roads Transforms Intention Into Reality: Step by Step</h2>
            <h3>1. Anchor Your Will</h3>
            <p>Every journey begins with a focused intention. Whether you seek answers about love, career, spiritual growth, or simply wish to explore what the universe wants to show you, Eerie Roads captures your will as the cryptographic seed of the expedition. This is not random — it is <strong>chaos enchained to purpose</strong>.</p>
            
            <h3>2. Generate Chaos Coordinates</h3>
            <p>Using proprietary <strong>entropy-driven algorithms</strong>, the app generates GPS coordinates that are mathematically random yet ontologically linked to your intention. No predictive models, no user profiling, no bias — just pure, uncorrelated chaos functioning as a divinatory medium. Each coordinate pair is a unique <strong>geographic sigil</strong>.</p>
            
            <h3>3. Navigate Into the Unknown</h3>
            <p>With <strong>OpenStreetMap offline rendering</strong> via osmdroid, you navigate to the generated point without internet dependency. The high-contrast dark cartography interface minimizes distraction and maximizes focus — essential for maintaining the gnostic state required for effective manifestation work.</p>
            
            <h3>4. Decode the Synchronicity</h3>
            <p>Upon arrival, the real work begins. Every object, symbol, encounter, animal, temperature shift, or gut feeling is potential data. The app includes a <strong>built-in synchronicity journal</strong> to log findings, tag patterns, and build a personal grimoire of manifested coordinates over time. What repeats? What surprises? The map learns your symbolic language.</p>

            <h2>Why Eerie Roads Is the Most Advanced Magickal GPS Tool on Android</h2>
            <h3>Intention-Driven Manifestation Engine</h3>
            <p>Unlike any other location-based app, Eerie Roads does not guide you to pre-existing points of interest. It <strong>creates points of interest from your will</strong>. The coordinate generation algorithm treats your intention as a boundary condition on chaotic entropy — producing destinations that are statistically random yet thematically resonant.</p>
            
            <h3>Absolute Digital Privacy — No Exceptions</h3>
            <p>Eerie Roads contains <strong>zero tracking libraries, zero Google Play Services dependencies, and zero telemetry</strong>. The app communicates directly with your device's native GPS hardware. No data leaves your phone. No profile is built. No analytics are collected. For practitioners of chaos magick, privacy is not a feature — it is a prerequisite for sovereign magical practice. <strong>Your intention is your own.</strong></p>
            
            <h3>Offline Chaos Engine — No Servers, No Surveillance</h3>
            <p>All coordinate generation occurs <strong>locally on-device</strong> using deterministic entropy extraction from device sensors. No API calls, no cloud processing, no third-party coordinate services. Your manifestation practice remains sovereign even in airplane mode. The offline maps (powered by <strong>OpenStreetMap</strong>) render smoothly via osmdroid with full zoom, pan, and location tracking.</p>
            
            <h3>Dark Cartography — Designed for Gnosis</h3>
            <p>The high-contrast <strong>dark map interface</strong> serves a dual purpose: it conserves battery during extended expeditions and, more importantly, it maintains the low-sensory environment conducive to gnosis. The interface is built with <strong>Jetpack Compose</strong> for fluid, responsive interaction that fades into the background, allowing the experience — not the UI — to command your attention.</p>

            <h2>Who Needs Eerie Roads? A Tool for Multiple Paths</h2>
            <h3>Chaos Magicians & Sigil Workers</h3>
            <p>The physical world becomes your <strong>sigil board</strong>. Each generated coordinate is a firing of the will made manifest in space. Walk the sigil. Let the environment charge it. Return with the synchronicity as evidence of the working. Eerie Roads integrates seamlessly with <strong>Austin Osman Spare's sigilization methodology</strong> — the map is the parchment, the journey is the gnosis, the discovery is the result.</p>
            
            <h3>Synchronicity Hunters & Reality Hackers</h3>
            <p>For those who experience reality as a web of meaningful coincidence, Eerie Roads is a <strong>laboratory for testing the physics of consciousness</strong>. Document patterns across multiple journeys. Identify whether certain intentions correlate with specific symbols, locations, or encounters. Build a personal dataset of how your will interacts with the probabilistic fabric of reality.</p>
            
            <h3>Urban Explorers & Anomaly Hunters</h3>
            <p>Discover locations that logic would never select. Abandoned structures, liminal spaces, forgotten pathways — the entropy engine has no bias toward the ordinary. Eerie Roads consistently reveals <strong>edges of the map</strong> that commercial GPS apps ignore.</p>
            
            <h3>Privacy-Conscious Travelers</h3>
            <p>For users who have de-Googled their phones or operate within a <strong>hardened privacy setup</strong>, Eerie Roads provides full navigation functionality without compromising digital sovereignty. No accounts. No permissions beyond location. No data leaving the device.</p>

            <h2>Technical Architecture: Built for Performance and Privacy</h2>
            <ul>
                <li><strong>Entropy Engine:</strong> On-device chaotic coordinate generation using sensor-derived entropy pools — no two journeys are ever the same</li>
                <li><strong>Map Rendering:</strong> OpenStreetMap via osmdroid — full offline capability, dark theme, minimal battery impact</li>
                <li><strong>GPS Pipeline:</strong> Direct Android location API integration — zero intermediaries, zero cloud hops, zero latency</li>
                <li><strong>Synchronicity Journal:</strong> Local SQLite database — all logs encrypted and stored exclusively on-device</li>
                <li><strong>UI Framework:</strong> Jetpack Compose + Material 3 — dark theme, adaptive layout, smooth 60fps navigation</li>
                <li><strong>Network Layer:</strong> OkHttp — used exclusively for map tile downloads, no telemetry, no analytics endpoints</li>
                <li><strong>Privacy Compliance:</strong> GDPR-compliant by design — no data collection means no data to protect</li>
            </ul>

            <h2>Eerie Roads vs. Conventional Navigation Apps</h2>
            <table class="comparison-table">
                <thead>
                    <tr><th>Feature</th><th>Eerie Roads</th><th>Other GPS Apps</th></tr>
                </thead>
                <tbody>
                    <tr><td>Intention-Based Routing</td><td>✅ Yes — coordinates generated from your will</td><td>❌ No — algorithmic POI recommendations</td></tr>
                    <tr><td>Privacy / No Tracking</td><td>✅ 100% offline, zero trackers</td><td>❌ Extensively track and monetize location data</td></tr>
                    <tr><td>Offline Operation</td><td>✅ Full offline coordinate generation + maps</td><td>⚠️ Limited offline, requires periodic connection</td></tr>
                    <tr><td>Dark Map Theme</td><td>✅ High-contrast dark cartography</td><td>⚠️ Light mode dominant, dark mode secondary</td></tr>
                    <tr><td>Synchronicity Journal</td><td>✅ Built-in grimoire for logging discoveries</td><td>❌ Not applicable</td></tr>
                    <tr><td>One-Time Purchase</td><td>✅ $9.99 — no subscription</td><td>❌ Often freemium with data monetization</td></tr>
                </tbody>
            </table>

            <h2>Frequently Asked Questions About Eerie Roads</h2>
            <h3>How does the entropy coordinate generation work?</h3>
            <p>Eerie Roads captures entropy from device sensors (accelerometer, gyroscope, ambient noise floor) and combines it with a hash of your written intention. This produces coordinates that are <strong>mathematically unpredictable yet causally linked to your will</strong> — the core principle of chaos magick applied to geolocation.</p>
            
            <h3>Can I use Eerie Roads without an internet connection?</h3>
            <p>Yes. All coordinate generation happens on-device, and map tiles can be cached for offline use. The app functions fully in airplane mode. No server communication is required at any point.</p>
            
            <h3>Is my location data tracked or stored anywhere?</h3>
            <p>No. Eerie Roads does not collect, transmit, or store your location data on any external server. <strong>Your coordinates, routes, and journal entries exist exclusively on your device.</strong> The app requests location permission solely for GPS positioning — this data is processed locally and never leaves the device.</p>
            
            <h3>What makes this different from a random GPS generator?</h3>
            <p>A random generator produces aimless points. Eerie Roads produces <strong>anchored chaos</strong> — the entropy is constrained by your intention, creating a divinatory feedback loop between will and world. The random element is the medium; your intention is the message.</p>
            
            <h3>Is this suitable for beginners in chaos magick?</h3>
            <p>Absolutely. Eerie Roads provides a <strong>structured, tangible entry point</strong> into manifestation practice. The feedback is immediate — set an intention, walk to the coordinates, observe what you find. It is a practical laboratory for learning how will interacts with reality.</p>
            
            <h3>Does the app work outside urban areas?</h3>
            <p>Yes. OpenStreetMap coverage includes rural areas, trails, and remote locations worldwide. Combined with offline functionality, Eerie Roads is equally effective in wilderness, suburban, and urban environments.</p>

            <h2>What Users Are Discovering</h2>
            <p>Practitioners report finding objects that directly symbolize their intention: a feather for a question about freedom, a specific coin for a prosperity working, an unexpected encounter with an animal corresponding to their intent. These are not coincidences — they are <strong>the universe's response to a willfully cast intention</strong>, mediated through the chaos engine and delivered to your GPS coordinates.</p>
            <p>The synchronicity journal reveals patterns across multiple journeys: certain locations recurring, specific symbols appearing across unrelated intentions, and a growing sense that the map is <strong>responding</strong> to the practitioner's evolution.</p>

            <h2>Technical Requirements</h2>
            <ul>
                <li>Android 6.0 (API 23) or higher</li>
                <li>GPS/Location hardware</li>
                <li>Approximately 50MB storage for map cache</li>
                <li>No Google Play Services required</li>
                <li>No internet connection required for core functionality</li>
            </ul>

            <h2>One-Time Purchase. Lifetime Access. No Subscriptions.</h2>
            <p><strong>Eerie Roads</strong> is available for a single payment of <strong>$9.99 USD</strong>. No subscriptions, no in-app purchases, no recurring fees. All features are unlocked from the moment of purchase. This is chaos magick applied to commerce: one transaction, permanent access, zero recurring obligations.</p>
            <p>The map is alive. The coordinates are forming. The synchronicities are already converging on the points where your intention meets the world. <strong>Download Eerie Roads now and take the first step into the living map of your own manifestation.</strong></p>
        `
    },
    {
        id: "lucid-dream",
        name: "Lucid Dream: Astral Projection",
        price: "$8.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagicklabs.luciddreamer&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_lucid_dream",
        status: "available",
        description: "Learn to have lucid dreams, keep a dream journal, and master astral projection. 🌙",
        image: "assets/images/luciddreamer.png",
        seo: {
            title: "Lucid Dream: Astral Projection & Lucid Dreaming App | Binaural Beats, Dream Journal for Android",
            description: "Download Lucid Dream — the complete lucid dreaming and astral projection app for Android. Binaural beats engine, unlimited dream journal, advanced stats, hermetic rituals, environmental sensors, and gamification. One-time purchase, no subscriptions.",
            keywords: "lucid dreaming, astral projection, lucid dream app, binaural beats, dream journal, dream stats, hermetic rituals, environmental sensors, gamification, dream recall, oneironautics, consciousness, sleep, meditation, buy esoteric app, chaos magick app, android occult app, cybermancy, dream magic, sleep tracker"
        },
        screenshots: [],
        detailedDescription: `
            <h2>Unlock the Power of Your Dreams</h2>
            <p><strong>Lucid Dream</strong> is your complete nightly kit for mastering lucid dreaming and astral projection. Whether you are a beginner taking your first steps into the subconscious or an experienced astral projector perfecting your technique, this app guides you through every phase of the night.</p>
            
            <h2>Key Features for the Conscious Dreamer</h2>
            <ul>
                <li><strong>Advanced Binaural Beat Engine:</strong> Experience real-time brainwave synchronization designed to induce altered states of consciousness. Our audio engine uses alpha pulses (deep relaxation), theta waves (hypnagogic state), delta waves (deep sleep), and gamma frequencies (REM lucidity triggers). The engine progresses automatically through your sleep cycle.</li>
                <li><strong>Unlimited Dream Journal:</strong> Record every experience with a fully customizable dream journal. Track your lucidity levels, vibrations, and specific dream types including astral projection, lucid dreams, sleep paralysis, and false awakenings. Search, filter, and review your entire dream history easily.</li>
                <li><strong>Advanced Statistics & Graphs:</strong> Track your progress with interactive charts and dashboards. Analyze your lucidity trends, dream type distribution, weekly activity heatmaps, and correlations with sleep duration. Understand your dream patterns and improve your practice.</li>
                <li><strong>Hermetic Ritual System:</strong> Align your mind and space before sleep with a guided 9-step preparation ritual. Cultivate the discipline needed for conscious dreaming, complete your nightly steps, earn XP, and generate powerful momentum toward astral mastery.</li>
                <li><strong>Smart Environmental Context:</strong> Automatic sensor data collection records room temperature, light, humidity, atmospheric pressure, and your activity level. Understand precisely how your physical environment affects dream recall and sleep quality.</li>
                <li><strong>Gamification & Progression:</strong> Stay motivated on your path. Unlock over 30 unique achievements, maintain practice streaks, and earn XP to level up. Every dream you record contributes to your astral profile.</li>
                <li><strong>Multilingual Support:</strong> Fully localized in English, Spanish, French, German, Italian, and Portuguese.</li>
            </ul>
            
            <h2>Why Choose Lucid Dream?</h2>
            <ul>
                <li><strong>One-Time Purchase:</strong> No monthly subscriptions, no annoying ads, no features locked behind paywalls.</li>
                <li><strong>100% Offline:</strong> No internet connection required for any core features or the audio engine.</li>
                <li><strong>Privacy First:</strong> Your subconscious thoughts are yours alone. All data is stored securely on your device.</li>
                <li><strong>No Hardware Restrictions:</strong> If your device lacks physical ambient sensors, an optional weather API ensures data accuracy.</li>
            </ul>
            
            <h2>What You Get</h2>
            <ul>
                <li>✓ Complete binaural beat engine with automatic sleep cycle progression</li>
                <li>✓ Unlimited dream journal entries with no storage limits</li>
                <li>✓ Full analytics dashboard with all charts unlocked</li>
                <li>✓ Guided 9-step hermetic ritual system</li>
                <li>✓ Smart environmental sensor integration</li>
                <li>✓ Gamified leveling system with 30+ unlockable achievements</li>
                <li>✓ All future updates included free</li>
            </ul>
            
            <h2>Technical Requirements</h2>
            <ul>
                <li>Android 6.0 or higher</li>
                <li>Headphones recommended for binaural beats</li>
                <li>Optional: ambient light and pressure sensors for environmental data</li>
            </ul>
            
            <h2>One-Time Purchase. Lifetime Access.</h2>
            <p><strong>Lucid Dream</strong> is available for a single payment of <strong>$9.99 USD</strong>. No subscriptions, no in-app purchases, no recurring fees. Take full control of your dreams. The portal awaits.</p>
        `
    },
    {
        id: "noctem-tools",
        name: "NOCTEM: Professional Paranormal Investigation Suite",
        price: "$14.99 USD",
        url: "https://play.google.com/store/apps/details?id=com.cha0smagicklabs.noctemapp&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=app_noctem_tools",
        status: "available",
        description: "NOCTEM: Professional Paranormal Investigation Suite. Take your paranormal research to the professional level with SLS camera, EVP recorder, and sensor suite. 👻",
        image: "assets/images/noctemnobg.png",
        seo: {
            title: "NOCTEM: Professional Paranormal Investigation Suite | SLS Camera & EVP Recorder App for Android",
            description: "Download NOCTEM — the professional paranormal investigation suite for Android. SLS camera with ML Kit skeleton tracking, high-fidelity EVP recorder, environmental monitoring, compass, and evidence management. One-time purchase, no subscriptions. Take your paranormal research to the next level.",
            keywords: "paranormal investigation app, noctem, sls camera app, evp recorder, ghost hunting app, paranormal research tool, spirit box, ghost detector, android paranormal app, ghost hunting, paranormal investigation, emf detector, ml kit skeleton tracking, buy esoteric app, cha0smagick labs, urban exploration app"
        },
        screenshots: [],
        detailedDescription: `
            <h3>Take Your Paranormal Investigations to the Professional Level with NOCTEM</h3>
            <p><strong>NOCTEM</strong> is a complete suite of tools designed specifically for paranormal investigators, urban explorers, and ghost hunting enthusiasts. Powered by advanced mobile technology and machine learning, NOCTEM bridges traditional investigation techniques with modern digital analysis.</p>

            <h4>⚠️ Advanced SLS Camera Technology</h4>
            <p>Experience the power of skeleton tracking on your mobile device. NOCTEM's SLS (Stick Lens System) camera uses Google ML Kit to detect human forms and skeletons in real-time. Unlike basic ghost radar apps, NOCTEM analyzes the environment to map anomalies invisible to the naked eye, providing a visual representation of potential entities.</p>

            <h4>🎙️ High-Fidelity EVP Recorder</h4>
            <p>Capture Electronic Voice Phenomena (EVP) with our specialized audio investigation tool. NOCTEM's recorder is optimized to capture unexplained vocalizations in the environment. Monitor audio levels in real-time and save high-quality evidence directly to your device for later analysis.</p>

            <h4>🧭 Paranormal Research Tools & Sensors</h4>
            <ul>
                <li><strong>Environmental Monitoring:</strong> Use your device's built-in sensors to monitor changes in the environment.</li>
                <li><strong>Directional Context:</strong> The integrated compass and location tagging help you identify key points and accurately document where evidence was captured.</li>
                <li><strong>Real-time Analysis:</strong> A clean, intuitive interface designed for low-light conditions lets you focus on your investigation without distractions.</li>
            </ul>

            <h4>📂 Evidence Management</h4>
            <p>Your evidence is yours. All photos, videos, and EVP recordings are stored locally on your device. NOCTEM does not upload your data to the cloud, ensuring the privacy of your investigations.</p>

            <h4>Key Features</h4>
            <ul>
                <li><strong>Real-time SLS Camera:</strong> Advanced skeletal mapping and pose detection with Google ML Kit.</li>
                <li><strong>Professional-grade EVP Capture:</strong> High-sensitivity audio recording for spirit communication.</li>
                <li><strong>Investigation Suite:</strong> Tools for context, orientation, and environmental EMF tracking.</li>
                <li><strong>Professional Graphics:</strong> A serious, professional interface designed for real investigators, optimized for low-light conditions.</li>
                <li><strong>Optimized for Android 15:</strong> Built with the latest CameraX and ML Kit standards for peak performance.</li>
            </ul>

            <h4>⚠️ Legal Notice</h4>
            <p>Since paranormal activity cannot yet be scientifically proven, we cannot guarantee that the app will communicate with real spirits or ghosts 100% of the time. This app is intended for paranormal research purposes only. Use it responsibly and always respect the locations you investigate.</p>

            <h3>One Purchase. Lifetime Access.</h3>
            <p>Download <strong>NOCTEM</strong> now for a one-time payment of <strong>$14.99 USD</strong>. No subscriptions, no in-app purchases. The night awaits you. 👻</p>
        `
    }
];

const booksData = [
    {
        id: "money-magick-pdf",
        name: "MONEY MAGICK: Pricing Is the Ritual",
        author: "Frater Alek0s",
        language: "English / Spanish",
        languageFlag: "us,es",
        price: "$27.00 USD",
        type: "book",
        status: "available",
        image: "assets/images/moneymagick.webp",
        description: "26 chapters, 117 pages per edition. Twenty-one operations on naming, pricing and collecting, six rites with their historical sources, and the mechanics nobody teaches: three prices, the silence, the invoice, the tenth.",
        hotmartLink: "https://pay.hotmart.com/K108848255Q?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_money_magick",
        seo: {
            title: "MONEY MAGICK: Pricing Is the Ritual (PDF, EN/ES) | Cha0smagick Labs",
            description: "A 21-day chaos magic working on money: name the figure, say the price, hold it, invoice it, collect. 117 pages per edition, English and Spanish, interactive PDF with a fillable journal. $27.",
            keywords: "money magick, chaos magic money, pricing ritual, prosperity magic, sigil for money, magical servitor, magia del dinero, PDF book"
        },
        detailedDescription: `
            <h1>MONEY MAGICK: Pricing Is the Ritual</h1>
            <p>Twenty-one operations on the only act that changes what you charge without asking anyone's permission.</p>
            <h2>What it is</h2>
            <p>26 chapters in five parts, 117 pages per edition. It starts from the sentence you said after the price and should not have said, and gives you twenty-one days to replace it. No income promises, no testimonials, no abundance vocabulary.</p>
            <h2>What it covers</h2>
            <p>Money as a promise with a number on it; the operator's six tools; three arcs of seven days; six rites with their historical sources; and the mechanics of pricing, asking, invoicing and collecting.</p>
            <h2>What you get</h2>
            <p>Both PDFs in one purchase, interactive: clickable contents, 21 fillable journal pages, twelve app links with QR codes. 30-day guarantee on Hotmart.</p>
        `
    },
    {
        id: "technomancy-complete-treatise-pdf",
        name: "TECHNOMANCY: The Complete Treatise of Magic, Code and Machine",
        author: "Frater Alek0s",
        language: "English / Spanish",
        languageFlag: "us,es",
        price: "$9.99 USD",
        type: "book",
        status: "available",
        image: "assets/images/technomancy.webp",
        description: "399 pages, 45 chapters, 7 parts: magic operated with technology and technology read as magic. Every claim carries an evidence mark; six complete projects with code that runs.",
        hotmartLink: "https://pay.hotmart.com/V108625258J?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_technomancy",
        seo: {
            title: "TECHNOMANCY: The Complete Treatise of Magic, Code and Machine | PDF",
            description: "A 399-page treatise, 45 chapters in 7 parts, on operating magic with technology. Every factual claim carries an evidence mark. Six complete projects with working code, bilingual edition. PDF, $9.99.",
            keywords: "technomancy, technomancy book, magic and code, sigil generator python, iching rust, arduino talisman, chaos magick, cybermagic, statistical journal, PDF book"
        },
        detailedDescription: `
            <h1>TECHNOMANCY: The Complete Treatise of Magic, Code and Machine</h1>
            <p>Most books about magic ask you to believe. This one asks you to run it, log the results, and catch yourself cheating.</p>

            <h2>What it is</h2>
            <p>399 pages, 45 chapters in 7 parts, on operating magic with technology and reading technology as magic, without giving up rigor. Every factual claim carries an evidence mark: documented fact, working model, experimental evidence, declared conjecture, or operational fiction. You always know what you are standing on.</p>

            <h2>The seven parts</h2>
            <ul>
                <li><strong>Foundations:</strong> Llull to Kircher to Jacquard, Babbage to Turing to ELIZA, chaos magic to cyberculture to LLMs.</li>
                <li><strong>The apparatus:</strong> altar as workstation, manufactured randomness, planetary hours, protocols and egregores.</li>
                <li><strong>The language:</strong> pseudocode, Python, Rust, Arduino, HTML/CSS/JS. Every listing is a real file that runs or compiles.</li>
                <li><strong>Operations:</strong> sigils, servitors, divination, glamour, electronic talismans, defence and dream work.</li>
                <li><strong>The laboratory:</strong> experimental design, measurement, minimal statistics, the skeptic technomancer.</li>
                <li><strong>Six complete projects:</strong> sigil generator in Python, I Ching oracle in Rust, Arduino talisman, web grimoire, statistical journal, autonomous servitor.</li>
                <li><strong>Appendices:</strong> bilingual glossary, annotated bibliography, I Ching and planetary hour tables, printable templates.</li>
            </ul>

            <h2>What you get</h2>
            <ul>
                <li>Both editions in one purchase: Spanish PDF (391 pages) and English PDF (399 pages).</li>
                <li>Fully hyperlinked, dark high-contrast screen edition, 170x240 mm.</li>
                <li>An analytical index of more than 500 entries.</li>
                <li>Every source verified against an external registry, and every code listing with its real output.</li>
            </ul>

            <p>No promise of supernatural results. The book teaches you to record, to test, and to catch yourself cheating.</p>
            <p>One-time purchase. Lifetime access. Instant download.</p>
        `
    },
    {
        id: "chaos-magick-for-absolute-beginners-pdf",
        name: "Chaos Magick for Absolute Beginners",
        author: "Frater Alek0s",
        language: "English / Spanish",
        languageFlag: "us,es",
        price: "$9.99 USD",
        type: "book",
        status: "available",
        image: "assets/images/chaosmagick-beginners.webp",
        description: "The Practitioner's Manual: 176 pages, 20 chapters and a 15-minute field mission at the end of each one. Sigils, gnosis, servitors, banishing and timing.",
        hotmartLink: "https://pay.hotmart.com/T108463145B?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_chaos_magick_absolute_beginners",
        seo: {
            title: "Chaos Magick for Absolute Beginners: The Practitioner's Manual | PDF",
            description: "A 176-page manual for the person who has never cast a circle: the Spare sigil method, six gates to gnosis, servitors, banishing and grounding, lunar and planetary timing, a 60+ term glossary and six ritual scripts. PDF, $9.99.",
            keywords: "chaos magick for beginners, chaos magic book, sigil magic, spare method, gnosis, servitors, banishing, grounding, lunar timing, beginner occult book, chaos magick pdf"
        },
        detailedDescription: `
            <h1>Chaos Magick for Absolute Beginners: The Practitioner's Manual</h1>
            <p>You don't need a lineage, a robe or permission. You need a method that works, and the discipline to test it. Twenty chapters, four parts, one rule: if it works, keep it; if it doesn't, throw it away.</p>

            <h2>What the book teaches</h2>
            <ul>
                <li><strong>Sigil magick, the Spare method, step by step:</strong> write the intent, reduce it, charge it, fire it, forget it.</li>
                <li><strong>Gnosis:</strong> six gates into the state where the work happens, plus the markers that tell you that you are there.</li>
                <li><strong>Servitors and thoughtforms:</strong> design one, feed it and dismiss it without haunting yourself.</li>
                <li><strong>Banishing and grounding:</strong> the daily firewall and the panic button.</li>
                <li><strong>Timing and divination:</strong> lunar and planetary timing, divination as pattern recognition, cut-ups, egregores and pop-culture godforms.</li>
            </ul>

            <h2>What comes with it</h2>
            <ul>
                <li>A 15-minute Field Mission at the end of every chapter.</li>
                <li>A glossary of more than 60 terms, correspondence tables and six ready-to-use ritual scripts.</li>
                <li>A troubleshooting guide for the weeks when nothing happens.</li>
                <li>Real QR codes to twelve companion apps for sigil generation, dream work, lunar timing and a magical diary.</li>
                <li>A chapter on safety, contraindications and grounding. This is a technology, not a religion.</li>
            </ul>

            <h3>Who it is for</h3>
            <p>Absolute beginners, lapsed occultists who want a system instead of a vibe, and practitioners who want a repeatable protocol they can test and drop when it stops working.</p>

            <p><strong>Format:</strong> A5 PDF, 176 pages, set for print and for screen. English edition; the official listing is bilingual (EN/ES) and states the Spanish edition is also available.</p>
            <p>One-time purchase. Lifetime access. Instant download.</p>
        `
    },
    {
        id: "manual-activacion-servidores-magicos-pdf",
        name: "Magical Servitors Manual",
        author: "Frater Alek0s",
        language: "Spanish",
        languageFlag: "es",
        price: "$3.99 USD (60% off)",
        type: "book",
        status: "available",
        image: "assets/images/servidores.png",
        description: "Learn how to create and activate magical servitors with Chaos Magick. Practical guide by Frater Alekos.",
        hotmartLink: "https://pay.hotmart.com/D104270399P?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_manual_servidores_magicos",
        seo: {
            title: "Magical Servitors Manual: Activation and Design Guide | Chaos Magick PDF",
            description: "Learn how to create and activate magical servitors with Chaos Magick. Practical guide by Frater Alekos to manifest real results. Download the PDF here. Buy esoteric books online.",
            keywords: "magical servitors, chaos magick, thought forms, egregores, sigil magic, practical occultism, frater alekos, buy esoteric books, chaos magick pdf, digital grimoire"
        },
        detailedDescription: `
            <h1>Magical Servitors: The Ultimate Manual for Creation and Activation</h1>
            <p>Looking for an effective way to influence your reality without obsolete rituals? Chaos Magick offers the most powerful tool of modern esotericism: magical servitors. In this practical PDF manual, you will discover how to design custom "spiritual software" to achieve your personal goals.</p>
            
            <h2>What is a Magical Servitor and why do you need this Manual?</h2>
            <p>A magical servitor is an entity created by the magician to execute a specific task: from attracting prosperity to providing protection. However, the most common mistake is not knowing how to activate them correctly.</p>
            <p>This book by Frater Alekos focuses on activation technology, ensuring your creations have the necessary energy to function autonomously and safely.</p>
            
            <h2>Featured Content of the Magical Servitors PDF</h2>
            <p>Key topics covered in this guide:</p>
            <ul>
                <li><strong>Sigil and Servitor Design:</strong> How to structure intention and physical form.</li>
                <li><strong>Activation Methods in Gnosis:</strong> Techniques to charge your entities with pure will.</li>
                <li><strong>Maintenance and Feeding:</strong> How to prevent a servitor from depleting or becoming unstable.</li>
                <li><strong>Difference between Servitors and Egregores:</strong> Understand the hierarchy of thought forms.</li>
            </ul>
            
            <h3>Advantages of Applied Chaos Magick</h3>
            <p>Unlike other systems, Chaos Magick is pragmatic. This manual does not ask you to believe in external deities, but in the power of your own psyche. It is a direct guide, no filler, ideal for the modern practitioner who values their time and seeks tangible results.</p>
        `
    },
    {
        id: "tratado-runas-cazadoras-caos-pdf",
        name: "Treatise of Chaos Hunter Runes",
        author: "Zener de Cydonia",
        language: "Spanish",
        languageFlag: "es",
        price: "$3.99 USD (80% off)",
        type: "book",
        status: "available",
        image: "assets/images/runascazadoras.png",
        description: "A disruptive magical system designed by Zener of Cydonia and Frater Alekos. The Alphabet of Desire for the New Age.",
        hotmartLink: "https://pay.hotmart.com/F104270966V?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_tratado_runas_cazadoras",
        seo: {
            title: "Chaos Hunter Runes Treatise: The Alphabet of Desire | PDF",
            description: "Discover the Chaos Hunter Runes, a disruptive magical system by Zener of Cydonia. Master the 64 runic servitors and the Magic Chess Matrix. Buy esoteric books and chaos magick PDF.",
            keywords: "chaos hunter runes, chaos magick, runic system, zener of cydonia, oracular system, alphabet of desire, magic chess, buy esoteric books, chaos magick pdf, digital grimoire"
        },
        detailedDescription: `
            <h1>Treatise of Chaos Hunter Runes: The Alphabet of Desire for the New Age</h1>
            <p>Do you feel that traditional runic systems do not fit the speed and flexibility of the modern world? The <strong>Treatise of Chaos Hunter Runes</strong> is not simply another book on divination; it is the presentation of a disruptive magical system, designed from scratch by <strong>Zener of Cydonia</strong> and edited by <strong>Frater Alekos</strong>, for those seeking to master the forces of chaos.</p>
            <p>This 44-page treatise is born from a bold premise: the creation of a proprietary system of correspondences that avoids the risks of altering ancient traditions (like the Futhark), offering instead a flexible, potent "alphabet of desire" adapted to the contemporary psyche.</p>
            
            <h2>What makes this system unique in the world?</h2>
            <ul>
                <li><strong>The Magic Chess Matrix:</strong> Unlike any other oracle, this system uses the strategic structure of chess to organize its 64 runic servitors. Each piece (King, Queen, Rook, Bishop, Knight, and Pawn) becomes an archetype of power with specific functions.</li>
                <li><strong>64 Pre-determined Servitors:</strong> The book functions as a grimoire of entities ready to be used. You will learn to work with the "King Rune" for personal dominion or the "Pawn Rune" for versatility and defense.</li>
                <li><strong>Cultural Synchronism:</strong> The manual masterfully integrates pre-Hispanic figures and ancient totems (such as the Guardians of the Sphinx and beings from New World mythology) for those who prefer totemic forms more familiar to their environment.</li>
                <li><strong>Real Activation Practice:</strong> Includes detailed methods for the physical creation of the runes, energetic charging, and ritual closing to ensure a safe and effective practice.</li>
            </ul>
            
            <h2>What you will discover inside:</h2>
            <ul>
                <li><strong>Foundations of Chaos:</strong> Why rigid systems fail and how the flexibility of the Hunter Runes allows you to mold reality to your will.</li>
                <li><strong>Power Correspondences:</strong> An exhaustive guide to the meanings of each rune according to its position in the matrix.</li>
                <li><strong>User Manual:</strong> Step-by-step instructions to consult the oracle and use the runes as engines of manifestation.</li>
            </ul>
            
            <h3>Ideal for:</h3>
            <p>Practitioners of Chaos Magic, esotericism enthusiasts looking for original author tools, and collectors of unique oracular systems.</p>
            
            <p><strong>Don't limit yourself to interpreting the future. With the Chaos Hunter Runes, you hold the spiritual technology to write it. Acquire your copy today and start hunting your own results.</strong></p>
        `
    },
    {
        id: "ouija-cazadora-pdf",
        name: "Ouija Cazadora: Chaos Magic Guide",
        author: "Zener de Cydonia",
        language: "Spanish",
        languageFlag: "es",
        price: "$3.99 USD (60% off)",
        type: "book",
        status: "available",
        image: "assets/images/ouijacazadora.png",
        description: "A profound exploration of psychic technology designed to transform the Ouija board into a high-precision ritual instrument.",
        hotmartLink: "https://pay.hotmart.com/B104271332D?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_ouija_cazadora",
        seo: {
            title: "Ouija Cazadora: Chaos Magic Guide to the Oracular Manual | PDF",
            description: "Master the ouija board with Chaos Magic. A practical guide by Zener de Cydonia and Frater Alekos for safe and effective rituals. Download the oracular manual PDF. Buy esoteric books.",
            keywords: "ouija board, chaos magic, zener de cydonia, oracular manual, spirit board, divination, safe ritual, buy esoteric books, chaos magick pdf, digital grimoire"
        },
        detailedDescription: `
            <h1>Ouija Cazadora: A Chaos Magic Guide to the Oracular Manual</h1>
            <p>Step beyond the myths and fears of the most misunderstood tool in the occult world. <strong>Ouija Cazadora (The Chaos Hunter Ouija)</strong> is not just a manual; it is a profound exploration of psychic technology designed to transform the Ouija board from a "parlor game" into a high-precision ritual instrument.</p>
            <p>Edited by <strong>Frater Alekos</strong> and written by <strong>Zener de Cydonia</strong>, this manual approaches the Ouija from the pragmatic and results-oriented perspective of Chaos Magic. Forget the Hollywood tropes—this guide focuses on "purifying" the practice, stripping away the dogma, and empowering the practitioner to command the experience with safety and intent.</p>
            
            <h2>What will you discover in this manual?</h2>
            <ul>
                <li><strong>The Science of the Oracle:</strong> Understand the historical roots and the psychological mechanisms that make the Ouija a powerful bridge to the subconscious and the astral plane.</li>
                <li><strong>The Shadow Grimoire (Grimorio de las Sombras):</strong> A dedicated section for those without previous knowledge, featuring specific rituals to open and close sessions safely.</li>
                <li><strong>Chaos Correspondence Systems:</strong> Learn how to interpret messages using three distinct alphabets: Phoenician, Germanic Futhark, and Theban runes.</li>
                <li><strong>Numerical Divination:</strong> A deep dive into the meaning of numbers from a Chinese and numerological perspective to add layers of precision to your readings.</li>
                <li><strong>Construction & Protection:</strong> Practical instructions on how to create your own "Hunter" board and the essential steps to cleanse the space from unwanted energies.</li>
            </ul>
            
            <h2>Why choose this guide?</h2>
            <p>Most books on the Ouija are either filled with superstition or debunking skepticism. <strong>Ouija Cazadora</strong> occupies the middle ground of the "Chaos Hunter": it respects the power of the tool while providing the technical "software" to master it. Whether you are looking for spiritual guidance, creative inspiration, or a direct link to your own "servants," this PDF provides the roadmap.</p>
            
            <p><strong>Master the board. Command the spirits. Own your reality.</strong></p>
        `
    },
    {
        id: "liber-lvpinux-pdf",
        name: "Liber Lvpinux: Lycanthropic Path",
        author: "Frater Alek0s",
        language: "English / Spanish",
        languageFlag: "us,es",
        price: "$3.99 USD (90% off)",
        type: "book",
        status: "available",
        image: "assets/images/liber.png",
        description: "An operative and esoteric guide exploring lycanthropy as a path of spiritual empowerment and psychic metamorphosis.",
        hotmartLink: "https://pay.hotmart.com/O104271155J?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_liber_lvpinux",
        seo: {
            title: "Liber Lvpinux: Lycanthropic Transformation and Chaos Magic | PDF",
            description: "Discover Liber Lvpinux by Frater Alekos. A grimoire on lycanthropy, chaos magic and the path of the animagus. Download the PDF guide. Buy esoteric books and digital grimoires.",
            keywords: "liber lvpinux, lycanthropy, chaos magic, frater alekos, animagus, spiritual transformation, left hand path, grimoire, buy esoteric books, chaos magick pdf, digital grimoire"
        },
        detailedDescription: `
            <h1>Liber Lvpinux: The Path of Lycanthropic Transformation and Chaos Magic</h1>
            <p>Is it possible to transcend the limits of the human form and connect with the primal force of the beast? <strong>Liber Lvpinux</strong> is much more than a treatise on mythology; it is an operative and esoteric guide that explores lycanthropy not as a curse, but as a path of spiritual empowerment and psychic metamorphosis.</p>
            <p>Written by <strong>Frater Alekos</strong>, this unique grimoire fuses the flexibility of Chaos Magic with ancestral traditions to offer a detailed map towards the "feralization" of the self. Through its pages, the reader is led on a journey traversing history, psychology, and the darkest ritual practice.</p>
            
            <h2>What secrets does Liber Lvpinux reveal?</h2>
            <ul>
                <li><strong>Occult Foundations:</strong> A deep exploration of the magical bases allowing connection with the wolf archetype.</li>
                <li><strong>Global Perspective:</strong> An analysis of lycanthropy in world cultures, from Palo Mayombe traditions and Bantu roots in Africa, to American shamanism and European legends.</li>
                <li><strong>The Way of the Animagus:</strong> Instructions on how to use lycanthropy as a spiritual path to reclaim instinctive power and absolute freedom.</li>
                <li><strong>Transformation Rituals:</strong> The manual details complex processes such as the use of arcane elixirs, chants of reversal, and work with the Mirror of Reflection (specifically obsidian) for identity management.</li>
                <li><strong>Nganga Management:</strong> Connection with cosmic powers and spirits assisting in the process of change and purification.</li>
            </ul>
            
            <h2>What you will find in this volume:</h2>
            <ul>
                <li><strong>Lycanthropy as Psychic Technology:</strong> How to break the veils of time and space to invoke the force of reverse transformation.</li>
                <li><strong>Safe Practice:</strong> Methods of purification, mineral salt baths, and sacred petals to cleanse the self after working with intense energies.</li>
                <li><strong>Chaotic Philosophy:</strong> The use of will and gnosis to restore the magician's true identity after communion with the wild.</li>
            </ul>
            
            <h3>Ideal for:</h3>
            <p>Advanced practitioners of Chaos Magic, scholars of dark shamanism, followers of the Left Hand Path, and any seeker interested in the frontiers of human identity.</p>
            
            <p><strong>Warning:</strong> This text deals with forces of human nature that demand respect and determination. It is not just a reading book; it is an invitation to observe your own reflection in the obsidian mirror and discover what lies beyond the skin.</p>
            
            <p><strong>Are you ready to unleash the inner beast? Acquire Liber Lvpinux and master the art of transformation.</strong></p>
        `
    },
    {
        id: "codex-chaoticus-pdf",
        name: "Codex Chaoticus: Complete Treatise on Chaos Magick",
        author: "Frater Alek0s",
        language: "English / Spanish",
        languageFlag: "us,es",
        price: "$4.99 USD",
        type: "book",
        status: "available",
        image: "assets/images/codexchaoticus.png",
        description: "The most comprehensive digital grimoire ever written on Chaos Magick. 27,000+ words, 15 APA tables, 5 sigil methods, servitor creation, and more.",
        hotmartLink: "https://pay.hotmart.com/W106595764X?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_codex_chaoticus",
        seo: {
            title: "CODEX CHAOTICUS — Complete Treatise on Chaos Magick | PDF",
            description: "The most comprehensive digital grimoire on Chaos Magick. 27,000+ words, 15 APA tables, 5 sigil methods, servitor creation, egregores & more. Buy the PDF now.",
            keywords: "chaos magick, codex chaoticus, digital grimoire, sigils, servitors, egregores, gnosis, frater alekos, chaos magick pdf, esoteric book, occult grimoire, technomancy, pop magick, neuroplasticity magic"
        },
        detailedDescription: `
            <h1>CODEX CHAOTICUS: The Complete Treatise on Chaos Magick</h1>
            <p>The <strong>Codex Chaoticus</strong> is the definitive digital grimoire of Chaos Magick, authored by <strong>Frater Alek0s</strong> of Cha0smagick Labs. This comprehensive 27,000+ word treatise covers the entire spectrum of Chaos Magick theory and practice, from foundational principles to advanced techniques. Featuring 15 professionally formatted APA tables, an academic bibliography with over 50 references, and a dark, professional design with a Spare-style sigil cover.</p>
            
            <h2>What's Inside</h2>
            <ul>
                <li><strong>Introduction to Chaos Magick:</strong> Gnosis, paradigms, belief as a tool, and the philosophical foundations.</li>
                <li><strong>Basic Training:</strong> Physical, mental, and spiritual skill development.</li>
                <li><strong>Magical Intention & Documentation:</strong> Setting intentions and maintaining your grimoire.</li>
                <li><strong>Primordial Energy:</strong> Ki, Chi, Prana, and Aether as building blocks of magical operations.</li>
                <li><strong>Invocations & Entity Pantheon:</strong> Working with a wide pantheon of entities.</li>
                <li><strong>Servitor Creation, Maintenance & Banishment:</strong> Complete lifecycle management of thought-forms.</li>
                <li><strong>Sigils: 5 Proven Methods:</strong> Graphic, Syllabic, Ouroboric, Magic Squares, and Spare method.</li>
                <li><strong>Hyper Sigils:</strong> Advanced nested sigil structures.</li>
                <li><strong>Charging, Activation & Nullification:</strong> Gnosis-based techniques.</li>
                <li><strong>Egregores, Astrosomes & Psychopomps:</strong> Hierarchy of thought-form entities.</li>
                <li><strong>Advanced Techniques:</strong> Death Ritual, Automatic Writing.</li>
                <li><strong>Urban Magick, Pop Magick & Glamour:</strong> Magic in modern life.</li>
                <li><strong>Digital & Gaming Magick:</strong> Technomancy for the 21st century.</li>
                <li><strong>Mental Reprogramming & Neuroplasticity:</strong> Chaos Magick meets neuroscience.</li>
                <li><strong>Full APA Bibliography:</strong> 50+ references.</li>
            </ul>
            
            <h2>Format</h2>
            <ul>
                <li>Professional PDF — instant download</li>
                <li>Dark design with Spare-style sigil cover</li>
                <li>Full-bleed cover, organized index, 15 APA tables</li>
                <li>English & Spanish versions included</li>
                <li>100% offline | No subscriptions | Lifetime access</li>
            </ul>
            
            <h3>Who It's For</h3>
            <p>Chaos magick practitioners (beginner to advanced), digital occultists, technomancers, students of Western esotericism, sigil and servitor creators, and anyone exploring magic as a technology of consciousness.</p>
            
            <p><strong>"Nothing is true. Everything is permitted."</strong></p>
            <p>One-time purchase. Lifetime access. Instant download.</p>
        `
    },
    {
        id: "tarot-chaos-pdf",
        name: "Tarot Chaos: Chaos Magick Applied to the Tarot",
        author: "Frater Alek0s",
        language: "English / Spanish",
        languageFlag: "us,es",
        price: "$9.99 USD",
        type: "book",
        status: "available",
        image: "images/tarotchaos.PNG",
        description: "Master the Tarot from the perspective of Chaos Magick. A digital grimoire that fuses the arcana with sigils, gnosis, and magical servitors.",
        hotmartLink: "https://pay.hotmart.com/J106598345U?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_tarot_chaos",
        seo: {
            title: "Tarot Chaos: Chaos Magick Applied to the Tarot | PDF",
            description: "Master the Tarot from the perspective of Chaos Magick. Learn to use the arcana as tools for sigilization, gnosis, and manifestation. Download the PDF now.",
            keywords: "tarot, chaos magick, tarot chaos, frater alekos, digital grimoire, technomancy, sigils, gnosis, major arcana, tarot pdf, esotericism, tarot book, chaotic magic, servitors, arcanum"
        },
        detailedDescription: `
            <h1>Tarot Chaos: The Digital Grimoire of Chaos Magick for the Tarot</h1>
            <p>The Tarot is not just an oracle — it is a system of power. In <strong>Tarot Chaos</strong>, Frater Alek0s reveals how to transform the 78 cards of the Rider-Waite Tarot into an engine of chaotic manifestation, using the principles of Chaos Magick: gnosis, sigilization, servitors, and paradigm shifting.</p>
            <p>This digital grimoire teaches you to leave behind passive interpretations and turn every card into an active tool of change. It is not about predicting the future — it is about creating it.</p>
            
            <h2>What Makes This Book Unique</h2>
            <ul>
                <li><strong>Tarot as Gnosis Technology:</strong> Learn to use the archetypal images of the Tarot as gnosis portals to charge sigils, communicate with servitors, and alter your consciousness at will.</li>
                <li><strong>22 Major Arcana as Power Tools:</strong> Each major arcana is broken down not as a "meaning," but as a chaos technology — a paradigm you can adopt, a sigil you can charge, an entity you can invoke.</li>
                <li><strong>Sigilization with the Tarot:</strong> Advanced methods to combine tarot cards with Austin Osman Spare's sigilization techniques. Create composite sigils using the arcana as an alphabet of desire.</li>
                <li><strong>Archetypal Servitors:</strong> Create magical servitors based on tarot archetypes. The Magician, the High Priestess, the Empress — turn them into operational entities for your magical work.</li>
                <li><strong>Chaotic Spreads:</strong> Non-linear spread systems designed specifically for Chaos Magick. Forget the Celtic Cross — here you will find The Spiral, Primordial Chaos, and the Void Spread.</li>
                <li><strong>Chaotic Correspondences:</strong> Tables linking each card to planets, elements, metals, runes, and gnosis states for precise magical work.</li>
            </ul>
            
            <h2>Grimoire Contents</h2>
            <ul>
                <li><strong>Introduction:</strong> The Tarot as a magical operating system</li>
                <li><strong>Chapter 1:</strong> Gnosis and Tarot — The state of consciousness that empowers the reading</li>
                <li><strong>Chapter 2:</strong> The 22 Major Arcana as Chaos Technologies</li>
                <li><strong>Chapter 3:</strong> The 56 Minor Arcana — Tools of everyday manifestation</li>
                <li><strong>Chapter 4:</strong> Advanced Sigilization with the Tarot</li>
                <li><strong>Chapter 5:</strong> Creation of Archetypal Servitors</li>
                <li><strong>Chapter 6:</strong> Chaotic Spreads and Non-Linear Systems</li>
                <li><strong>Chapter 7:</strong> The Tarot as a Paradigm Shift Tool</li>
                <li><strong>Appendix:</strong> Chaotic Correspondences Tables</li>
            </ul>
            
            <h2>Format</h2>
            <ul>
                <li>Professional PDF — instant download</li>
                <li>Dark design with sigil art cover</li>
                <li>Interactive index with hyperlinks</li>
                <li>100% offline | No subscriptions | Lifetime access</li>
            </ul>
            
            <h3>Who This Book Is For</h3>
            <p>Chaos Magick practitioners (beginner to advanced), tarot readers seeking a more active approach, technomancers, and anyone interested in using the Tarot as a technology of consciousness.</p>
            
            <p><strong>"Nothing is true. Everything is permitted."</strong></p>
            <p>One-time purchase. Lifetime access. Instant download.</p>
        `
    },
    {
        id: "urban-magick-pdf",
        name: "URBAN MAGICK: The Complete Treatise of Applied and Theoretical Urban Magic",
        author: "Frater Alek0s",
        language: "English / Spanish",
        languageFlag: "us,es",
        price: "$19.90 USD",
        type: "book",
        status: "available",
        image: "assets/images/urbanmagick.png",
        description: "A complete treatise on applied and theoretical urban magic: 33 chapters, 7 appendices, 211 pages in English and 212 in Spanish, both PDFs in one purchase.",
        hotmartLink: "https://pay.hotmart.com/Y108686800A?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_urban_magick",
        seo: {
            title: "URBAN MAGICK: Applied and Theoretical Urban Magic | PDF EN/ES",
            description: "Two editions, one city. 33 chapters and 7 appendices on urban magic: psychogeography, sigils and graffiti, the Linking Sigil, servitors, rave ritual and a measurable method. Both PDFs, $19.90.",
            keywords: "urban magick, urban magic, psychogeography, linking sigil, graffiti sigil, city magic, servitors, egregore, chaos magick, ritual, PDF book"
        },
        detailedDescription: `
            <h1>URBAN MAGICK: The Complete Treatise of Applied and Theoretical Urban Magic</h1>
            <p><strong>Two editions, one city.</strong> 33 chapters, 7 appendices and more than 200 pages in each language. You receive both PDFs: the English edition (211 pages) and the Spanish edition (212 pages).</p>

            <p>This is not a collection of spells. It is a method: declare a checkable intention, execute the procedure, close it with an explicit gesture and record the result before interpreting it.</p>

            <h2>What It Covers</h2>
            <ul>
                <li><strong>Psychogeography:</strong> the city as a magical surface and the walk as a procedure.</li>
                <li><strong>Sigils, graffiti and the Linking Sigil:</strong> mark-making where it can be seen.</li>
                <li><strong>Maps and altars:</strong> the map as an instrument, the altar from what a flat contains.</li>
                <li><strong>Servitors and egregores:</strong> building, feeding, closing, with the risks stated.</li>
                <li><strong>Sound and rave ritual:</strong> rhythm, volume and crowd as an altered-state technology.</li>
                <li><strong>Digital magic, glamour, money, food and desire:</strong> the everyday material of an urban practice.</li>
                <li><strong>Day and night operations:</strong> different city, different rules.</li>
                <li><strong>A thirty-day campaign:</strong> a complete sequence to run end to end.</li>
                <li><strong>Measurement, statistics and the skeptical operator:</strong> measure what can be measured and say clearly what cannot.</li>
            </ul>

            <h2>It Corrects the Record</h2>
            <p>Hexorius is documented as a godform from 2020, not an ancient god. Anthropology, sociology and psychology run through every part.</p>

            <h2>What You Get</h2>
            <ul>
                <li>English PDF, 211 pages, and Spanish PDF, 212 pages, in one purchase.</li>
                <li>Fully hyperlinked, with internal navigation and an analytical index.</li>
                <li>Glossary, worksheets and safety protocols.</li>
                <li>12 app cards with QR codes, plus the books, the bundles and the developer page.</li>
                <li>One-time purchase. Instant download. No subscription.</li>
            </ul>

            <p><strong>Who it is for:</strong> someone who already practises and wants a method that survives a spreadsheet. If you have never cast anything, start with Chaos Magick for Absolute Beginners.</p>
            <p>One-time purchase. Lifetime access. Instant download.</p>
        `
    },
    {
      id: "catholiconomicon-pdf",
      name: "CATHOLICONOMICON — Chaos Magick for Catholic Practitioners",
      author: "Frater Alek0s",
      language: "English / Spanish",
      languageFlag: "us,es",
      price: "$9.99 USD",
      type: "book",
      status: "available",
      image: "assets/images/catholiconomicon.png",
      description: "A digital grimoire of Catholic chaos magick: sigils built from the Roman Rite, a working table of saint correspondences, pentacle workings, servitor design, and complete rituals.",
      hotmartLink: "https://pay.hotmart.com/A107900946S?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_catholiconomicon",
      seo: {
        title: "CATHOLICONOMICON — Chaos Magick for Catholic Practitioners | PDF",
        description: "Digital grimoire of Catholic chaos magick: Roman Rite sigils, saint correspondences, pentacle workings, servitors and full rites. EN and ES. Buy the PDF.",
        keywords: "catholic chaos magick, catholic grimoire, roman rite sigils, saint correspondences, pentacle ritual, catholic servitors, chaos magic for catholics, spanish grimoire, latin ritual magic, sigils, ceremonial magic, PDF book"
      },
      detailedDescription: `<h1>CATHOLICONOMICON — Chaos Magick for Catholic Practitioners</h1>
            <p>A digital grimoire for magicians who practice inside a Catholic frame. Every technique here is drawn from the Roman Rite and the wider Western ceremonial tradition, and every one of them is method rather than doctrine: nothing here asks you to stop believing what the Church teaches in order to start working.</p>
            <h2>What You Will Master</h2>
            <ul>
                <li><strong>Sigils from the Roman Rite.</strong> How the traditional formulae are actually structured, which parts can be cut into a sigil, and where the boundaries sit.</li>
                <li><strong>A saint correspondence table.</strong> Not a generic list. Each entry gives the saint, the traditional attribute, the planetary or angelic association, and a concrete use you can build on.</li>
                <li><strong>Pentacle workings.</strong> Using the pentacle as a ritual frame rather than as decoration: orientation, the four watchtowers, and a full single-figure method.</li>
                <li><strong>Servitor design.</strong> Choosing a sigil to carry a specific task, naming, and the maintenance that keeps it useful instead of decorative.</li>
                <li><strong>Rites that hold together.</strong> Adaptation protocols for the Angelus, the Sign of the Cross, and using Latin and vernacular in the same working.</li>
            </ul>
            <h3>100% RISK-FREE 7-DAY GUARANTEE</h3>
            <p>Read it. If it does not give you a working method you can actually use, get a full, unconditional refund via Hotmart. No questions asked.</p>
            <p>One-time purchase. Lifetime access. Instant download. English and Spanish.</p>    `    },
    {
      id: "complete-practical-treatise-magical-servitors-pdf",
      name: "The Complete Practical Treatise on Magical Servitors",
      author: "Frater Alek0s",
      language: "English / Spanish",
      languageFlag: "us,es",
      price: "$9.99 USD",
      type: "book",
      status: "available",
      image: "assets/images/covertps.webp",
      description: "368-page operational treatise on the creation, maintenance and banishing of magical servitors. 8 parts, 35 chapters, 211 figures, 227 verified sources. Every claim labelled.",
      hotmartLink: "https://pay.hotmart.com/U108075109V?checkoutMode=2&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=book_servitors_treatise",
      seo: {
        title: "The Complete Practical Treatise on Magical Servitors | PDF",
        description: "A 368-page treatise on creating, maintaining and banishing magical servitors. 35 chapters, 211 figures, 227 verified sources, and every claim labelled. Buy the PDF.",
        keywords: "magical servitors, servitor creation, servitor banishing, servitor drift, chaos magick, thought form, egregore, servitor maintenance, magick safety, grimoire pdf, digital grimoire, frater alekos, esoteric book pdf"
      },
      detailedDescription: `<h1>The Complete Practical Treatise on the Creation and Elimination of Magical Servitors</h1>
            <p>A 368-page operational treatise on the creation, maintenance and banishing of magical servitors. The full working lifecycle, documented end to end: <strong>8 parts, 35 chapters, 211 figures and 6 appendices.</strong></p>
            <p><strong>The book documents a practice. It does not assert that the practice works.</strong> Wherever it discusses mechanism it names which of three levels it is speaking at — operational claim, empirical claim, or interpretive claim. That distinction is the spine of the volume, and it is what makes the book arguable instead of merely authoritative.</p>
            <h2>What You Will Master</h2>
            <ul>
                <li><strong>The three-level spine.</strong> Every mechanism statement is filed as an operational, empirical or interpretive claim, so you can audit the book instead of taking it on tone.</li>
                <li><strong>The complete lifecycle.</strong> Design and specification, construction, charging and activation, maintenance and feeding, monitoring and drift, banishing, and failure recovery.</li>
                <li><strong>Safety as doctrine.</strong> Seventeen contraindications, a five-level emergency protocol, a taxonomy of drift, and an automatic self-dissolving servitor for the cases the operator cannot handle.</li>
                <li><strong>A verifiable bibliography.</strong> 227 sources, each carrying a DOI or Wikidata identifier, the printed list audited in Appendix D, plus a disclosure of what the list deliberately does not contain.</li>
                <li><strong>Built as a reference.</strong> Figure index and quick-reference appendices so the volume keeps working after you finish reading it.</li>
            </ul>
            <h2>The Edition</h2>
            <ul>
                <li>A4 dark-ground: near-black page, cream body text at 16.3:1 contrast</li>
                <li>Contrast verified by a rendered-pixel census of the actual PDF</li>
                <li>368 pages &middot; 211 figures &middot; 6 appendices</li>
                <li>Second edition &middot; Volume I of the Chaos Magic Trilogy</li>
                <li>English and Spanish included</li>
            </ul>
            <h3>Who This Is For</h3>
            <p>Practitioners who already work with servitors and want the lifecycle in one place, readers who want mechanism separated from interpretation, and anyone who needs a protocol instead of improvisation when a working goes wrong. It is a technical manual and deliberately non-hierarchical.</p>
            <p>One-time purchase. Lifetime access. Instant download. English and Spanish.</p>    `
    }
];