export const caseStudies = [
  {
    slug: "private-label-packaging",
    brand: "Goodfood",
    title: "Building the Private Label from zero",
    category: "Packaging",
    year: "2020–Present",
    tileColor: "#D7F24C",
    tileTextColor: "#0F3D2E",
    tileImage: "/private-label/hero-chocolate-award.jpg",
    tileObjectPosition: "object-top",
    brief:
      "In 2020, Goodfood launched its private label line. I joined to define the packaging territory and build the studio from the ground up.",
    idea: "**Customers should never feel bored buying only Goodfood:** each product tells its own story, Trader Joe's-charming, inside one cohesive brand system.",
    whatIDid:
      "**We've designed nearly 4,000 SKUs, I personally designed over 900,** leading a team of 10 designers at a pace of 40 packages a week, concept to print in 48 hours.",
    role: ["Creative Direction", "Packaging Design", "Studio Build-Out", "Art Direction", "Team Leadership"],
    heroImage: "/private-label/hero-packaging-band.jpg",
    heroAspect: "aspect-[3000/750]", // ratio réel de l'image : rien n'est rogné
    sections: [
      {
        tag: "The system",
        headline: "One system, every aisle.",
        body: "Sauces, spreads, snacks, drinks and dessert, nearly 4,000 SKUs that had to feel like one family. **Playful enough to stand alone, disciplined enough to read as Goodfood side by side.**",
        // Disposition en quinconce, comme Jonny et Food Photography (photos entières, optimisées dans public/private-label/gallery)
        stagger: true,
        images: [
          { src: "/private-label/gallery/gum.jpg", columns: "1 / span 6" }, // laisse la place à l'huile d'olive
          { src: "/private-label/gallery/olive-oil.jpg", columns: "7 / span 6" }, // 50 % plus grande (6 colonnes au lieu de 4)
          "/private-label/gallery/frozen-fudge.jpg",
          "/private-label/gallery/frozen-vanilla.jpg",
          "/private-label/gallery/cake-1.jpg",
          "/private-label/gallery/cake-2.jpg",
          "/private-label/gallery/matcha-latte.jpg",
          "/private-label/gallery/spring-water.jpg",
          "/private-label/gallery/sparkling-water.jpg",
          "/private-label/gallery/tonic-water.jpg",
          "/private-label/gallery/coconut-water.jpg",
          "/private-label/gallery/coffee.jpg",
          "/private-label/gallery/coffee-2.jpg",
          // Les 3 sels sur la même rangée : gros sel et sel de table côte à côte, sel fin avec légende en grand
          { src: "/private-label/gallery/salt-coarse.jpg", columns: "1 / span 3" },
          { src: "/private-label/gallery/salt-table.jpg", columns: "4 / span 3" },
          { src: "/private-label/gallery/salt.jpg", columns: "7 / span 6" },
          "/private-label/gallery/yogurt-lemon.jpg",
          "/private-label/gallery/marshmallows.jpg",
        ],
      },
      {
        // Encadré : texte à gauche, kaléidoscope des fichiers techniques à droite (1 image par seconde)
        box: true,
        boxBeat: 1,
        tag: "Behind the shelf",
        headline: "Beautiful is only half the job.",
        body: "A great concept means nothing if it can't be printed. Every one of those packages also had to be **press-ready down to the dieline** for our printers, and **fully compliant with Canadian food labelling regulations**, reviewed hand in hand with Regulatory Affairs, in English and in French.\n\nAlong the way, I became an expert in **Nutrition Facts tables**. Against my will.",
        images: [
          "/private-label/technical/arborio-rice.jpg",
          "/private-label/technical/green-lentils.jpg",
          "/private-label/technical/jasmine-rice.jpg",
          "/private-label/technical/dried-black-beans.jpg",
          "/private-label/technical/multicolour-quinoa-review.jpg",
          "/private-label/technical/pearl-couscous.jpg",
          "/private-label/technical/basmati-rice.jpg",
          "/private-label/technical/red-lentils.jpg",
          "/private-label/technical/bulgur-wheat.jpg",
          "/private-label/technical/dry-chickpea.jpg",
          "/private-label/technical/millet.jpg",
          "/private-label/technical/dried-navy-beans.jpg",
          "/private-label/technical/parboiled-white-rice.jpg",
          "/private-label/technical/green-split-peas.jpg",
          "/private-label/technical/cornmeal.jpg",
          "/private-label/technical/pearl-barley.jpg",
          "/private-label/technical/dried-red-kidney-beans.jpg",
          "/private-label/technical/couscous.jpg",
          "/private-label/technical/white-quinoa.jpg",
        ],
      },
      {
        // GIF des chips, après l'encadré des fichiers techniques
        image: "/private-label/gallery/chips-flavours.gif", // version ralentie (0,6 s par saveur) et allégée de 08.gif
      },
    ],
    results: {
      label: "The Recognition",
      items: [
        "Nearly 4,000 SKUs designed",
        "900+ personally designed",
        "48-hour concept-to-print pipeline",
        "Global & Canadian design awards",
      ],
      team: [
        { role: "Lead Designers", names: "Lucille Gamard, Charline Baubeau, Anna Maria Cipolla and so many more" },
        { role: "Art Director", names: "Claudio Cutro" },
        { role: "Photographer", names: "Ilich Leon" },
        { role: "Food Stylist", names: "Cristina Camacho" },
      ],
    },
    resultsBg: "#000000",
    resultsTextColor: "#FFF8EC",
    resultsTeamBg: "#B7F5EC",
    resultsTeamTextColor: "#0F3D2E",
    credits: "Creative Direction & Packaging Design: Valentine de Leotard, Goodfood Private Label Studio",
  },
  {
    slug: "richard",
    brand: "Richard for Goodfood",
    title: "How to build a distinctive asset, from TV to the inbox",
    category: "Distinctive Brand Asset · TV Campaign",
    year: "2023–Present",
    tileColor: "#B7F5EC",
    tileTextColor: "#0F3D2E",
    tileVideo: "/richard/video.mp4",
    tileImage: "/richard/hero.jpg",
    brief:
      "Almost any meal-kit ad could be the competition's: same claims, same stock bowls, same thirty forgettable seconds.",
    idea: "Unless you find a character that dissociates you from the category entirely. That's Richard, **a local raccoon furious at Goodfood** because our meal kits are portioned so precisely that nothing's left for him to scavenge.",
    whatIDid:
      "Not there to look polished, there to provoke and be unmistakable: **more than 80% of people surveyed associate him with Goodfood on sight.**",
    role: ["Brand Strategy", "Distinctive Asset Development", "TV Campaign", "Creative Direction (Client-side)", "Agency Partnership"],
    featured: "80%+ unprompted brand association · live across email, site, social, YouTube & TV",
    heroVideo: "/richard/video.mp4", // la vidéo en haut de page
    heroImage: "/richard/hero.jpg", // affiche de la vidéo pendant son chargement
    sections: [
      {
        images: ["/richard/doorstep.jpg", "/richard/garbage-can.jpg"],
        imageGrid: true,
      },
      {
        tag: "The rollout",
        headline: "Everywhere, on purpose.",
        body: "**A distinctive asset only works if it's everywhere**: email, site, social, YouTube, TV. He shows up for Boxing Day, Valentine's, Canada Day, game day, whatever the calendar needs, built with John St., me on both sides of the table.",
        images: [
          "/richard/camp-goodfood-kid.jpg",
        ],
        imageGrid: true,
      },
      {
        tag: "The puppet",
        headline: "Loved enough to adopt.",
        body: "Kids loved Richard so much, Goodfood turned him into a limited-edition puppet. **$5 from every puppet sold went to Second Harvest**, bringing the joke full circle: the raccoon mad about zero waste, helping reduce it.",
        images: ["/richard/puppet.jpg"],
        textBelow: true,
      },
      {
        // La photo statique de Richard, tout en bas de page
        image: "/richard/hero.jpg",
      },
    ],
    results: {
      label: "The Run",
      items: [
        "80%+ unprompted brand association",
        "Live everywhere: email, site, social, YouTube & TV",
        "40+ videos and counting, 3+ years running",
        "The most recognizable asset in the brand's toolkit",
      ],
      team: [
        { role: "Agency", names: "John Street Toronto" },
        { role: "EVP Goodfood", names: "Jennifer Stahlke" },
        { role: "Creative Director Goodfood", names: "Valentine de Leotard" },
        { role: "Puppet", names: "Puppet Island" },
      ],
    },
    resultsBg: "#000000",
    resultsTextColor: "#FFF8EC",
    resultsTeamBg: "#B7F5EC",
    resultsTeamTextColor: "#0F3D2E",
    credits: "Creative Direction: Valentine de Leotard (client & creative partner) · Agency: John St.",
  },
  {
    slug: "goodfood-rebranding",
    brand: "Goodfood",
    title: "A rebrand built to disrupt a category",
    category: "Branding",
    year: "2021–2022",
    tileColor: "#0F3D2E",
    tileTextColor: "#B7F5EC",
    tileImage: "/goodfood-rebranding/tile-holiday.jpg",
    brief:
      "In 2021, Goodfood partnered with a Toronto agency to redesign the brand from the ground up, for a crowded meal-kit market.",
    idea: "**Bold colours, intense typography and illustrations mixing tradition with modernity** positioned Goodfood as a disruptor, not another safe grocery brand.",
    whatIDid:
      "As Senior Creative Director, I guided the agency and **rolled the new identity out across every medium**: campaigns, digital, the delivery fleet, packaging, even the tape.",
    role: ["Creative Direction", "Brand Roll-Out", "Campaign Direction", "Art Direction", "Team Leadership"],
    heroImage: "/kaleido2/00.jpg",
    heroAspect: "aspect-[1600/685]", // ratio réel de la mosaïque : aucune case n'est coupée
    sections: [
      {
        tag: "The campaigns",
        headline: "Campaigns that refused to be ignored.",
        body: "Summer kicked off with a disruptive campaign: bold lines, intense colours, photos appetizing enough to make you hungry on sight.\n\nFor the holidays, the focus shifted to gifts, family dinners and everything a successful season needs.",
        // Zoom sur les affiches (zoom = agrandissement, focus = centre des affiches dans la photo)
        imageColumns: [
          [{ src: "/goodfood-rebranding/campaign-summer-wall.jpg", zoom: 1.4, focus: [0.52, 0.59] }],
          [{ src: "/goodfood-rebranding/tile-holiday.jpg", zoom: 1.3, focus: [0.5, 0.47] }],
        ],
      },
      {
        tag: "The fleet",
        headline: "Nothing better than a van in the brand's colours.",
        body: "Nothing says ultra-fast delivery quite like a van wrapped head to toe in the new identity.",
        image: "/goodfood-rebranding/hero-van.jpg",
      },
      {
        tag: "The packaging",
        headline: "Limited budget, no additional colours, no problem.",
        body: "Boxes and bags were printed in only the brand's two main colours, for cost and the environment. We used the tape instead, to add colour and talk seasonality.",
        // Galerie horizontale, texte à gauche, photos entières (hauteur commune, largeur naturelle)
        gallery: true,
        galleryText: true,
        images: [
          "/goodfood-rebranding/bag-goodtimes.jpg",
          "/goodfood-rebranding/tape-birds.jpg",
          "/goodfood-rebranding/tape-bbq.jpg",
          "/goodfood-rebranding/easyprep-ingredients.jpg",
        ],
      },
      {
        tag: "The swag",
        headline: "Goodfood has never been so cool.",
        body: "From warehouse uniforms to notebooks, everything got redesigned for the new brand, down to promotional gifts like this tote bag.",
        gallery: true,
        galleryText: true,
        images: [
          "/goodfood-rebranding/swag-tshirt-banana.jpg",
          "/goodfood-rebranding/swag-notebook.jpg",
          "/goodfood-rebranding/swag-tote.jpg",
          "/goodfood-rebranding/swag-tshirt-carrot.jpg",
          "/goodfood-rebranding/swag-cap.jpg",
        ],
      },
      {
        tag: "In the wild",
        headline: "The brand showed up everywhere, even on the page.",
        body: "A matching cookbook brought the identity to the kitchen table, and the rebrand landed in the pages of Chatelaine too.",
        gallery: true,
        galleryText: true,
        images: [
          "/goodfood-rebranding/cookbook-cover.jpg",
          "/goodfood-rebranding/cookbook-spread.jpg",
          "/goodfood-rebranding/6.webp",
          "/goodfood-rebranding/studio-neon.jpg",
        ],
      },
      {
        tag: "The digital",
        headline: "Everywhere you scroll.",
        body: "With the marketing studio team, we produced digital assets across every channel, from Pinterest to TikTok to CRM.",
        gallery: true,
        galleryText: true,
        images: [
          "/goodfood-rebranding/campaign-bikeride.jpg",
          "/goodfood-rebranding/campaign-bigplates.jpg",
          "/goodfood-rebranding/campaign-park.jpg",
        ],
      },
    ],
    results: null,
    credits: "Creative Direction & Brand Roll-Out: Valentine de Leotard, Goodfood, with a Toronto branding agency",
  },
  {
    slug: "davidstea",
    brand: "DAVIDsTEA",
    title: "Eight years building DAVIDsTEA's creative studio",
    category: "Creative Direction",
    year: "2010–2019",
    tileColor: "#0F3D2E",
    tileTextColor: "#B7F5EC",
    tileImage: "/davidstea-new/tile-holiday-wreath.jpg",
    brief:
      "I joined DAVIDsTEA as its first in-house marketer and **spent eight years growing from Graphic Designer to Creative Director,** building the brand's internal creative studio from the ground up.",
    idea: "**Every touchpoint had to feel handmade, not corporate:** packaging, campaigns, product design and in-store merchandising, all built in-house instead of farmed out to agencies.",
    whatIDid:
      "**I led packaging, product and campaign direction for every single product and tea drop, not just the big seasons: up to 18 collections a year,** growing the creative team along the way.",
    role: ["Creative Direction", "Packaging Design", "Product Design", "Campaign Direction", "Team Leadership"],
    heroCarousel: [
      "/davidstea-new/carousel-macarons.jpg",
      "/davidstea-new/carousel-metowe.jpg",
      "/davidstea-new/carousel-oasis.jpg",
    ],
    heroCarouselBeatMs: 2500,
    heroCarouselAspect: "aspect-[2600/715]", // ratio du visuel le plus large : les côtés ne sont jamais rognés
    sections: [
      {
        bgColor: "#B7F5EC",
        noBorder: true,
        copyBg: "#000000",
        copyTextColor: "#FFF8EC",
        tag: "The calendar",
        quote: {
          text: "Merchandising execution is highlighted by strong performance of personalized and customizable gifts and kits, as well as innovative hard goods product, that resonated with customers during the important holiday quarter.",
          attribution: "Luis Borgen, CFO, DAVIDsTEA · Q4 FY2015 earnings call, April 2016",
        },
        image: "/davidstea-new/family-shot.jpg",
        imageCrop: { aspect: "16 / 9", position: "center bottom" }, // image recadrée : on coupe le haut
      },
      {
        bgColor: "#B7F5EC",
        images: [
          "/davidstea-new/winter-houses.jpg",
          "/davidstea-new/seasonal-kit.jpg",
          "/davidstea-new/crackers.jpg",
          "/davidstea-new/beauty-duo.jpg",
          "/davidstea-new/nordic-mug.jpg",
          "/davidstea-new/collectible-jar.jpg",
          "/davidstea-new/stacked-classics.jpg",
          "/davidstea-new/stacked-sweet-decadent.jpg",
          "/davidstea-new/holiday-spirit.jpg",
          "/davidstea-new/tea-wreath.jpg",
          "/davidstea-new/beauty-duo-sleighride.jpg",
          "/davidstea-new/beauty-duo-cranberrybark.jpg",
          "/davidstea-new/sampler-winterfav-01.jpg",
          "/davidstea-new/collectible-jar-cranberrybark.jpg",
          "/davidstea-new/solo-candycanecrush.jpg",
          "/davidstea-new/solo-caramelshortbread.jpg",
          "/davidstea-new/solo-sleighride.jpg",
          "/davidstea-new/solo-walnutorangescone.jpg",
          "/davidstea-new/solo-whitecranberrybark.jpg",
          "/davidstea-new/nordic-mug-hollybranch.jpg",
          "/davidstea-new/nordic-mug-weave-icicle.jpg",
          "/davidstea-new/nordic-mug-weave-red.jpg",
          "/davidstea-new/nordic-mug-glass-village.jpg",
          "/davidstea-new/tea-press.jpg",
          "/davidstea-new/hero-24dot.jpg",
          {
            bg: "#000000",
            color: "#FFF8EC",
            heading: "A fandom of its own.",
            body: "Fan groups on Facebook grew to **hundreds of thousands of members**, swapping tins and predicting flavours before the calendar even launched, **a yearly ritual** of its own.",
          },
        ],
        imageCarousel: true,
      },
      {
        tag: "The campaign",
        headline: "From the homepage to the store shelf.",
        body: "**The Come Together campaign had to read as one brand everywhere it showed up**: website, inbox, in-store window, down to how it was actually merchandised on the shelf.",
        image: "/davidstea-new/in-situ-website.jpg", // la homepage en entier, pleine largeur
        // Les 3 autres en dessous, entières et à la même hauteur (ratio = largeur / hauteur)
        imageRow: true,
        images: [
          { src: "/davidstea-new/in-situ-mobile.jpg", ratio: 1195 / 1600 },
          { src: "/davidstea-new/in-situ-storefront.jpg", ratio: 1335 / 1600 },
          { src: "/davidstea-new/in-situ-store-display.jpg", ratio: 863 / 1600 },
        ],
      },
      {
        bgColor: "#B7F5EC",
        images: [
          // Texte d'intro du carrousel : en premier, avant les 25 visuels
          {
            bg: "#000000",
            color: "#FFF8EC",
            heading: "From a simple tea to a full world.",
            body: "Every collection started with the tea, then came the real job: **building the full storytelling around it.** Trend research, colour palette and illustration style, then packaging, gift sets, storefront windows, down to **how the story lived on the shelf.**",
          },
          ...Array.from({ length: 25 }, (_, i) => `/davidstea-new/collection-story/slide-${String(i + 1).padStart(2, "0")}.jpg`),
        ],
        imageCarousel: true,
      },
    ],
    resultsBg: "#B7F5EC",
    resultsTextColor: "#0F3D2E",
    results: {
      label: "Highlight · The Advent Calendar Phenomenon",
      image: "/davidstea-new/hero-24dot-layers-large.jpg",
      items: [
        "**$1M+ in advent calendar pre-orders alone**, before the season even started",
        "**Hundreds of thousands of units** sold every year",
        "Fan communities **hundreds of thousands strong** on Facebook",
        "**9 years** running the brand's every collection launch",
      ],
    },
    credits: "Creative Direction & Packaging Design: Valentine de Leotard, DAVIDsTEA Creative Studio",
  },
  {
    slug: "goodfood-presents",
    brand: "Goodfood",
    title: "Goodfood Presents, 650K+ views on YouTube",
    category: "Documentary Series",
    year: "2022–2023",
    tileColor: "#B7F5EC",
    tileTextColor: "#0F3D2E",
    tileYoutube: { id: "c3UGpoLg9MQ", start: 2, end: 9 },
    brief:
      "**Goodfood puts a face behind the ingredients.** Every box carries the work of real Canadian producers, and Goodfood Presents is how we introduce you to them.",
    idea: "**Documentary-style, shot on location, built around the people and the place,** not a studio set.",
    whatIDid:
      "I traveled coast to coast to meet them: a Pacific fishing family, a Manitoba cattle farm, a Montreal institution running on one recipe since 1969.",
    role: ["Concept & Creative Direction", "Campaign Direction", "Social Media"],
    heroImage: "/kaleido2/04.jpg", // mosaïque des tournages
    tileImage: "/goodfood-presents/hero-1.jpg", // carte de la home : on garde les vaches
    heroAspect: "aspect-[1600/685]", // ratio réel : aucune case n'est coupée
    sections: [
      {
        tag: "British Columbia",
        headline: "Organic Ocean.",
        body: "Off the coast of British Columbia, a family-run fishery has harvested wild halibut, black cod and steelhead trout for generations, boat by boat.\n\n**My office that day was a boat in the middle of the bay during the catch.**",
        video: "c3UGpoLg9MQ",
      },
      {
        tag: "Montreal, QC",
        headline: "Casa Dei Ravioli.",
        body: "A Montreal institution run by the same family since 1969. **Three generations, one recipe, zero shortcuts,** shot in a single day in a kitchen older than Goodfood itself.",
        video: "RTTDy2-ngZc",
        bgColor: "#EEFBF8",
      },
      {
        tag: "Manitoba",
        headline: "8 Acres.",
        body: "A family cattle farm in Manitoba, raising free-range, grass-fed beef the way it used to be done. **Knowing where your food comes from isn't a tagline out there, it's just how the farm runs.**",
        video: "InSphcQEuFE",
      },
      {
        tag: "Quebec",
        headline: "Quebec Farms, JAG & GNC.",
        body: "Jardins A. Guérin has grown radishes in Sherrington since the early 1960s. GNC Farms, since 1986, is behind the beets and squash in the box. **Two farms, one episode, the unglamorous work that actually fills a meal kit.**",
        video: "LS70jB03yO4",
        bgColor: "#EEFBF8",
      },
    ],
    behindTheBox: [
      "/goodfood-presents/btb-organic-ocean.mp4",
      "/goodfood-presents/btb-casa-dei-ravioli.mp4",
      "/goodfood-presents/btb-8-acres.mp4",
    ],
    results: {
      label: "The Series",
      stat: "650K+",
      statLabel: "combined views across the Goodfood Presents YouTube playlist",
      description:
        "A recurring documentary format that turned supplier relationships into content, giving members a reason to trust what's in the box.",
    },
    resultsBg: "#B7F5EC",
    resultsTextColor: "#0F3D2E",
    credits: "Creative & Documentary Direction: Valentine de Leotard, for Goodfood",
  },
  {
    slug: "beat-the-founder",
    draft: true,
    brand: "Activate",
    title: "Beat the Founder",
    category: "Speculative Pitch",
    year: "2026",
    tileColor: "#B7F5EC",
    tileTextColor: "#0F3D2E",
    tileImage: "/beat-the-founder/spark-excited.jpg",
    brief:
      "A creative director pitch built for Activate's co-founders, Adam and Jenn. The brief: take Adam's own idea, \"beat my score, play free for a year\", and **show it as a real, shippable campaign instead of a watered-down version of his pitch.** I concepted the mechanic, designed the brand's first distinctive character, and mapped the full 90-day path to launch.",
    role: ["Creative Direction", "Concept Development", "Character Design (AI-assisted)", "Campaign Strategy", "Executive Presentation"],
    featured: "Speculative pitch deck, presented directly to Activate's founders",
    heroImage: "/beat-the-founder/poster.png",
    sections: [
      {
        headline: "The mechanic.",
        body: "Adam's real score, loaded live into every game in every store: a ghost that races the player in real time. **Beat it on the spot and you play free for a year.** Posted at the entrance, on social, in email: impossible to miss, before or after.",
        images: ["/beat-the-founder/poster-in-store.png", "/beat-the-founder/social-1.png"],
      },
      {
        headline: "Spark.",
        body: "Every distinctive brand owns a character people recognize before they read a word of copy. The machines can be copied, the format can be copied, **nobody else gets to own the character standing next to them.** I designed Spark, Activate's first brand-level mascot, as a placeholder built in Nano Banana to give the team something real to react to instead of a brief. A shape simple enough to recognize instantly, flexible enough to bend into any mood the brand needs.",
        images: ["/beat-the-founder/spark-excited.jpg", "/beat-the-founder/spark-electric.jpg", "/beat-the-founder/spark-sleeping.jpg", "/beat-the-founder/spark-sad.jpg"],
      },
      {
        headline: "Every win gets announced.",
        body: "Beat Adam's score anywhere and it doesn't stay quiet, a bat signal over the skyline, a post naming the new champion, congratulations from the brand itself. **Proof every time that the free year is actually there to be won.**",
        images: ["/beat-the-founder/bat-signal.png", "/beat-the-founder/email.png"],
      },
    ],
    results: {
      label: "The Pitch",
      description:
        "Ninety days to launch, mapped week by week, brief and backend scoping, design toolkit build-out, teaser and PR runway, then a sustain phase built around recurring champions and surprise in-store rematches. Presented directly to Activate's co-founders as a fully-realized concept.",
    },
    credits: "Creative Direction & Concept: Valentine de Leotard · Character design: AI-assisted (Nano Banana)",
  },
  {
    slug: "food-photography",
    brand: "Food Photography",
    title: "Food photo & art direction",
    category: "Photo Art Direction",
    year: "Goodfood",
    tileImage: "/projects/foodphoto/fork-web.jpg", // carte de la home : la fourchette (copie optimisée de fork1.jpg)
    brief:
      "Our recipes were sold exclusively online, so customers had to taste them with their eyes first. **No appetite appeal, no sales.**\n\nI collaborated with talented food stylists and photographers to make our customers' mouths water: a winning recipe, with an average of 30 recipes shot every week, not counting editorial and advertising photography.\n\nStyling, lighting and composition were built for both editorial warmth and e-commerce clarity.",
    introFirst: true, // le brief passe avant la photo, en lignes plus longues
    role: ["Photo Art Direction", "Food Styling Direction", "Creative Direction"],
    heroImage: "/projects/foodphoto/web/bbq.jpg", // photo BBQ en haut (copie web de BBQpsd.jpg)
    heroAspect: "aspect-[1800/1007]", // ratio réel : rien n'est rogné
    sections: [
      {
        tag: "Recipes",
        stagger: true, // disposition en quinconce, comme Jonny (grandes images horizontales, petites verticales)
        images: [
          "/projects/foodphoto/web/thai-curry.jpg",
          "/projects/foodphoto/web/gnocchi-vertical.jpg",
          "/projects/foodphoto/web/alouette-burger.jpg",
          "/projects/foodphoto/web/spiced-chicken.jpg",
          "/projects/foodphoto/web/fork.jpg",
          "/projects/foodphoto/web/turkey.jpg",
          "/projects/foodphoto/web/lumache-pesto.jpg",
          "/projects/foodphoto/web/gnocchi.jpg",
          "/projects/foodphoto/web/thai-bbq-chicken.jpg",
          "/projects/foodphoto/web/meatballs-vertical.jpg",
          "/projects/foodphoto/web/classic-recipe.jpg",
          "/projects/foodphoto/web/meatballs.jpg",
        ],
      },
    ],
    results: null,
    credits: "Photo Art Direction: Valentine de Leotard, for Goodfood",
  },
  {
    slug: "jonny-italian-eatery",
    draft: true, // fusionné dans la page Brand Identity (jus-laitues) : plus de carte sur la home
    brand: "Jonny's Italian Eatery",
    title: "A delivery-only Italian sandwich shop",
    category: "Identity",
    year: "2021",
    tileColor: "#B7F5EC",
    tileTextColor: "#0F3D2E",
    tileImage: "/jonny-new/02-bag.jpg", // carte de la home : le sac
    tilePosition: "44.75% 50%", // le sac est un peu à gauche dans la photo : on le recentre dans la carte
    brief:
      "During Goodfood's On Demand chapter, we launched a series of dark-kitchen restaurants, this one was my playground.",
    idea: "**A handcrafted, made-to-order Italian sandwich delivered in 20 minutes, no room for second place.**",
    whatIDid:
      "**I created the brand identity, designed the packaging system, and led the photo art direction** end to end.",
    role: ["Brand Identity", "Packaging Design", "Photo Art Direction", "Creative Direction"],
    heroImage: "/kaleido2/09.jpg", // image du haut : caprese + logo, au ratio réel (aucun rognage)
    heroAspect: "aspect-[1600/685]",
    sections: [
      {
        tag: "The identity",
        headline: "Authenticity, fast.",
        body: "Every decision, from logo to food styling, had to instantly read as authentic and irresistible: **delivery that actually feels like the better option.**",
        images: ["/jonny-new/02-bag.jpg", { src: "/jonny-new/03-cards.jpg", columns: "8 / span 5" }], // cartes un peu plus grandes
        stagger: true, // disposition en quinconce
      },
      {
        tag: "The packaging",
        headline: "One system, every touchpoint.",
        body: "Packaging, stickers and photography all had to read as **one handcrafted world**, built fast, for a dark kitchen with no storefront to lean on.",
        images: ["/jonny-new/05-cup.jpg", "/jonny-new/04-jonny.gif", "/jonny-new/07-wraps.jpg", "/jonny-new/06-sandwich.jpg"],
        stagger: true, // disposition en quinconce
      },
    ],
    results: null,
    credits: "Brand Identity & Creative Direction: Valentine de Leotard, for Goodfood's On Demand division",
  },
  {
    slug: "jus-laitues",
    // Page Brand Identity : Jus & Laitues, puis Jonny's Italian Eatery en dessous
    brand: "Brand Identity",
    title: "Making virtual restaurants feel real",
    category: "Jus & Laitues · Jonny's Italian Eatery",
    year: "2021",
    tileColor: "#0F3D2E",
    tileTextColor: "#B7F5EC",
    tileImage: "/juslaitues-new/01.jpg",
    brief:
      "During Goodfood's On Demand chapter, we launched a series of delivery-only, dark-kitchen restaurants with no physical storefront. **Two of them were my playground, built from scratch.**",
    role: ["Brand Identity", "Packaging Design", "Photo Art Direction", "Creative Direction"],
    heroImage: "/juslaitues-new/01.jpg",
    heroAspect: "aspect-[1600/918]", // ratio réel : photo du haut entière
    sections: [
      {
        tag: "Jus & Laitues",
        headline: "Fresh, stylized, organic.",
        body: "Fresh salads and smoothies for our members. **A visual identity built around fresh greens, stylized vegetable forms and an organic graphic language**, extended across food photography, cups, bowls, napkins and delivery packaging.",
        stagger: "large", // quinconce en grand, peu d'espace : images entières, rien n'est coupé
        images: ["/juslaitues-new/10.jpg", "/juslaitues-new/02.jpg", "/juslaitues-new/03.jpg", "/juslaitues-new/04.jpg", "/juslaitues-new/05.jpg", "/juslaitues-new/06.jpg", "/juslaitues-new/07.jpg"], // packaging à la suite, sans texte
      },
      {
        // Jonny's Italian Eatery, sous Jus & Laitues (reprend la mise en page de son ancienne page)
        tag: "Jonny's Italian Eatery",
        headline: "Authenticity, fast.",
        body: "A handcrafted, made-to-order Italian sandwich delivered in 20 minutes. **I created the brand identity, designed the packaging system and led the photo art direction**, so delivery actually feels like the better option.",
        stagger: "large", // même disposition que Jus & Laitues : grand quinconce, peu d'espace
        images: ["/kaleido2/09.jpg", "/jonny-new/02-bag.jpg", "/jonny-new/03-cards.jpg", "/jonny-new/05-cup.jpg", "/jonny-new/04-jonny.gif", "/jonny-new/07-wraps.jpg", "/jonny-new/06-sandwich.jpg"],
      },
    ],
    results: null,
    credits: "Brand Identity & Creative Direction: Valentine de Leotard, for Goodfood's On Demand division",
  },
]

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug)
