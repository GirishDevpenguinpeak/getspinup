/**
 * Real Spin Up SEO case studies.
 * Each entry drives both the /case-studies grid and the /case-studies/:slug article page.
 * Figures are taken from the client's Google Search Console / Google Analytics reports.
 */

export const caseStudyPhone = '+91 8200691281'

// Shared laptop frame from the original case studies. The website screenshot is layered inside it.
export const caseStudyLaptopFrame = '/assets/case-laptop-frame.png'

const dataNote = 'All figures shown are taken directly from Google Search Console, Google Analytics and Google AI reports.'

export const caseStudies = [
  {
    slug: 'little-lebanon-seo',
    image: '/assets/case-little-lebanon.png',
    screenImage: '/assets/case-little-lebanon-screen.jpg',
    title: 'Little Lebanon — 240% More Organic Traffic',
    client: 'Little Lebanon',
    location: 'Osborne Park, Perth',
    industry: 'Halal Lebanese restaurant',
    category: 'local-seo',
    categoryLabel: 'Local SEO',
    tags: ['SEO', 'AI SEO', 'Content'],
    year: '2026',
    duration: '3 months',
    summary:
      'A Halal-certified Lebanese restaurant went from just below page one to a page-one spot, with organic users growing 240% in three months.',
    headline: "How Little Lebanon Went From Hidden Gem to Perth's Most Searched Lebanese Table",
    intro: [
      `Even a great restaurant needs to be discovered. Little Lebanon, a Halal-certified Lebanese restaurant in Osborne Park, had it all — the food, the charcoal grill and a crowd for the weekend buffet. What it lacked was visibility on Google, where Perth locals could find it before anybody else.`,
      `In three months, we helped the restaurant get it done. Clicks from organic search rose from 1.42K to 5.07K, impressions grew from 23K to 77.1K and the average position improved from 11.8 to 8.4. This is how it was achieved.`,
    ],
    results: [
      { value: '+240%', label: 'Organic users' },
      { value: '5.07K', label: 'Monthly search clicks' },
      { value: '+87%', label: 'Google AI impressions' },
    ],
    dataNote,
    story: [
      {
        heading: 'About Spin Up',
        paragraphs: [
          `Spin Up is a digital marketing agency that helps brands get discovered, trusted and chosen online. Our work spans SEO, AI SEO and content development, built for the way people search today — a traditional Google result, a map listing or an AI answer. We partner with local businesses in Australia, India and the USA, and one principle drives every project: growth you can measure.`,
        ],
      },
      {
        heading: 'The objective',
        paragraphs: [
          `Little Lebanon wanted Perth to know it was there. The restaurant had already won customers over through its food, so the goal was to repeat that success online by turning searches into visits and bookings.`,
          `We set three clear objectives:`,
        ],
        bullets: [
          `Get on page one for the searches that matter — Lebanese food restaurants, lunch spots and charcoal grills were the phrases hungry local searchers used to decide where to eat.`,
          `Bring the right Australians in through organic search. The restaurant did not need just any traffic; it needed people close enough to Osborne Park to visit.`,
          `Get featured in AI answers. As more diners ask AI tools where to eat, Little Lebanon needed to be mentioned in those answers, not just listed as another link.`,
        ],
      },
      {
        heading: 'The challenges',
        paragraphs: [
          `Osborne Park is a busy dining zone with plenty of high-quality Middle Eastern restaurants in Perth. Before our work began, Little Lebanon sat just below the first page for many important searches, averaging position 11.8 — effectively invisible.`,
          `The restaurant also had a story worth telling, from open-flame charcoal cooking to Friday and Sunday buffets and banquets. Its website was not telling that story well enough to answer the questions potential diners were asking. Meanwhile, more and more people were getting their answers from AI-generated summaries.`,
        ],
      },
      {
        heading: 'Our solution',
        paragraphs: [
          `We started with the way real diners research a meal. Instead of chasing one keyword, we grouped related phrases — charcoal grills, Lebanese food, lunch places and breakfast buffets — and wrote a useful article for each group. Every article opened with a direct answer to a specific question, used natural Australian English and finished with FAQs phrased the way people actually ask them.`,
          `The Osborne Park address, Halal certification, menu and other core details stayed consistent across every piece. We added internal links and connected the content to the restaurant's Facebook page so search engines could see a real local business behind the words.`,
        ],
      },
      {
        heading: 'The results',
        paragraphs: [
          `The numbers moved quickly. Over three months, search clicks from Australia increased by 257%, from 1.42K to 5.07K, and impressions grew from 23K to 77.1K. Average position improved from 11.8 to 8.4 — a page-one spot — and click-through rate edged up from 6.2% to 6.6%.`,
          `Google Analytics tells the rest of the story. Between 26 August and 23 November 2026, organic users rose 240.1% to 4,105 from 1,207, and returning users grew from 226 to 800 — a sign that people liked the site and came back. Organic users also recorded 547 key events.`,
          `On the AI side, impressions in Google's generative AI features grew from 1.49K to 2.79K, roughly 87% more visibility in the answers locals increasingly trust.`,
        ],
      },
    ],
    approach: [
      {
        title: 'Search intent first',
        text: 'Grouped charcoal grill, Lebanese food, lunch and buffet searches into the topics people actually ask about.',
      },
      {
        title: 'Answer-first content',
        text: 'Wrote Australian-English articles with direct answers, real-life FAQs and consistent address, Halal and menu details.',
      },
      {
        title: 'Connected and measured',
        text: 'Linked articles to key site pages and Facebook, then tracked clicks, users, key events and AI impressions.',
      },
    ],
    focus: ['SEO strategy', 'Keyword clusters', 'Answer-first content', 'FAQs', 'Internal linking', 'AI SEO', 'Analytics'],
    cta: {
      title: 'Ready to Fill Your Own Tables?',
      text: 'Great food deserves to be found. If you want more of the right people discovering your business on Google and in AI answers, let’s talk.',
      label: 'Book a free SEO consultation',
    },
    metaTitle: 'Little Lebanon Case Study: 240% More Organic Traffic',
    metaDescription:
      "See how Spin Up helped Perth's Little Lebanon Restaurant lift organic users by 240% and grow monthly search clicks from 1.42K to 5.07K in three months.",
    featured: true,
  },
  {
    slug: 'matteos-gourmet-pizza-seo',
    image: '/assets/case-matteos-pizza.png',
    screenImage: '/assets/case-matteos-pizza-screen.jpg',
    title: "Matteo's Gourmet Pizza — 5x Search Impressions",
    client: "Matteo's Gourmet Pizza",
    location: 'High Wycombe, Perth',
    industry: 'Independent pizzeria',
    category: 'local-seo',
    categoryLabel: 'Local SEO',
    tags: ['SEO', 'AI SEO', 'Content'],
    year: '2026',
    duration: '3 months',
    summary:
      'A High Wycombe pizzeria moved from page two to page one, growing search impressions more than fivefold from 1.48K to 8.27K in three months.',
    headline: "From Page Two to Page One: Matteo's Gourmet Pizza Case Study",
    intro: [
      `Imagine a family in High Wycombe trying to decide what to have for dinner. Nobody feels like cooking, so someone reaches for their phone and searches “pizza delivery near me”. Whatever shows up first gets the order.`,
      `For years, that was not Matteo's Gourmet Pizza. The food was excellent and the atmosphere friendly, but the website was barely working online. Our job was to change that. Three months later, search impressions had grown from 1.48K to 8.27K. Here is how we did it.`,
    ],
    results: [
      { value: '5x', label: 'More search impressions' },
      { value: '12.1 → 9.3', label: 'Average Google position' },
      { value: '+265%', label: 'Google AI impressions' },
    ],
    dataNote,
    story: [
      {
        heading: 'Meet Spin Up',
        paragraphs: [
          `We are Spin Up, a team that helps local businesses get noticed online without the jargon. Our work covers SEO, AI SEO and content that sounds like a person wrote it — because a person did. We work with clients across Australia, India and the US, and we measure everything we do.`,
        ],
      },
      {
        heading: 'The brief',
        paragraphs: [
          `Matteo's had a clear picture of itself: a place where friends and family gather, share a pizza and leave with a good memory. Our job was to carry that warmth online.`,
          `In practical terms, that meant showing up when locals searched for the best pizza in High Wycombe, pizza deals or a family combo — and being the name AI tools mentioned when people asked for a recommendation.`,
        ],
      },
      {
        heading: 'The hurdles',
        paragraphs: [
          `First, pizza is crowded. National chains outspend local shops on advertising, so even a brilliant independent can land on page two or three. Matteo's was averaging position 12.1, just outside the first page where most people never scroll.`,
          `Second, the menu was richer than the website made it sound. Traditional and gourmet pizzas, vegan cheese, gluten-free bases, ribs, wings and cheesy meatballs were all on offer, but search engines had little to work with.`,
          `Third, search habits are changing. Hungry people want quick answers about deals, opening hours and delivery, and plenty now get them from an AI summary without clicking a link at all.`,
        ],
      },
      {
        heading: 'Our solution',
        paragraphs: [
          `We started with the way people actually talk. Rather than focus on a single keyword, we gathered searches around best pizza, delivery offers, combos and lunch, then wrote an article for each cluster. Every article answered the question, used friendly Australian English and closed with FAQs in the customer's own words.`,
          `We made the facts credible too. The Kalamunda Road address, opening hours and menu options stayed consistent everywhere, and the articles linked back to the About Us page, the pizza deals page and the Matteo's Facebook page — helping search engines confirm there is a real local pizzeria behind the content.`,
        ],
      },
      {
        heading: 'The results',
        paragraphs: [
          `Then the numbers moved. Compared with the previous three months, Matteo's was seen more than five times as often in searches across Australia: impressions rose from 1.48K to 8.27K. Clicks went from 8 to 44 and average position improved from 12.1 to 9.3, lifting the restaurant onto page one. Click-through rate held steady at 0.5% while visibility skyrocketed.`,
          `AI featured in the growth as well. Impressions in Google's generative AI features climbed from 34 to 124 — about 265% growth — putting Matteo's in the answers Perth diners are starting to rely on.`,
        ],
      },
    ],
    approach: [
      {
        title: 'Cluster the searches',
        text: 'Best pizza, delivery offers, combos and lunch queries each became their own useful article.',
      },
      {
        title: 'Keep the facts consistent',
        text: 'Address, hours and menu repeated across pages, with links to About, deals and Facebook.',
      },
      {
        title: 'Watch the numbers move',
        text: 'Impressions 1.48K → 8.27K, position 12.1 → 9.3 and AI impressions 34 → 124.',
      },
    ],
    focus: ['Local SEO', 'Content clusters', 'FAQ content', 'Internal linking', 'AI SEO', 'Reporting'],
    cta: {
      title: 'Your Turn to Be the First Name They Find',
      text: `Matteo's did not change its pizza — it changed how easily hungry locals could find it. If your business needs the same visibility, we can help.`,
      label: 'Start with a free SEO consultation',
    },
    metaTitle: "Spin Up Case Study for Matteo's Gourmet Pizza",
    metaDescription:
      "How Spin Up increased search impressions for Matteo's Gourmet Pizza from 1.48K to 8.27K in three months? Find out more.",
    featured: true,
  },
  {
    slug: 'smoky-charcoal-chicken-seo',
    image: '/assets/case-smoky-chicken.png',
    screenImage: '/assets/case-smoky-chicken-screen.jpg',
    title: 'Smoky Charcoal Chicken — 2x Key Events',
    client: 'Smoky Charcoal Chicken',
    location: 'Mirrabooka, Perth',
    industry: 'Halal charcoal chicken shop',
    category: 'conversion',
    categoryLabel: 'Conversion',
    tags: ['SEO', 'AI SEO', 'Content', 'CRO'],
    year: '2026',
    duration: 'Ongoing',
    summary:
      'A Mirrabooka charcoal chicken shop doubled its website key events from 1,582 to 3,153 and grew Google AI impressions from 228 to 9.42K.',
    headline: "Great Chicken, Smarter Website: Smoky Charcoal Chicken's Growth Story",
    intro: [
      `Learn how Spin Up helped a Mirrabooka charcoal chicken business turn more of its visitors into customers and get mentioned roughly 40 times more often in Google's AI answers.`,
    ],
    results: [
      { value: '3,153', label: 'Key events, up from 1,582' },
      { value: '+100%', label: 'Key event growth' },
      { value: '9.42K', label: 'Google AI impressions' },
    ],
    dataNote,
    story: [
      {
        heading: 'Who we are, and why they called us',
        paragraphs: [
          `Spin Up helps local businesses get seen by the customers already looking for them, and gives those customers a good reason to click. Our services include SEO and AI SEO, and we write in plain language that sounds like the business owner — because the content should sound human. We work with clients in Australia, India and the US.`,
          `Smoky Charcoal Chicken wanted its existing website to reach its Mirrabooka base. The menu of Halal charcoal chicken, meat boxes, kebabs and lamb ribs could be ordered for pickup or delivery across Perth, but the site needed to turn more visitors into orders.`,
        ],
      },
      {
        heading: 'What the restaurant wanted',
        paragraphs: [
          `The owners put it simply: they wanted their website to work as hard as their charcoal grill. That meant more visitors ready to order, a clearer path from reading to calling or ordering, and a place in the AI answers that Perth families increasingly use when deciding what to have for dinner.`,
        ],
      },
      {
        heading: 'What was getting in the way',
        paragraphs: [
          `It was not a traffic problem. Organic search had sent 5,131 users over the year to 24 November; the business needed to make better use of the visitors it already had.`,
          `The site had good pages, but it was not clear what visitors should do next. People could read about the charcoal chicken and then leave without taking any action.`,
          `Competition for terms like “charcoal chicken” and “chicken in Perth” is fierce, so keywords alone would not move the needle. And AI was barely mentioning the business: in the six months before we started, the site appeared just 228 times in Google's generative AI features.`,
        ],
      },
      {
        heading: 'What we did about it',
        paragraphs: [
          `We rewrote and restructured pages around the real questions hungry people ask — how to feed a family quickly, what goes into a meat box and whether the chicken is Halal — and answered those questions right at the top of each page. The fried chicken, kebab and lamb rib pages were cleaned up to tell one coherent story that ties back to the main Perth page.`,
          `We also made the next step obvious. Simple, always-visible ordering actions now tell readers exactly what to do next.`,
        ],
      },
      {
        heading: 'So, did it work?',
        paragraphs: [
          `Absolutely — the biggest gains came exactly where we focused. Comparing 1 January to 24 November 2026 with the same period in 2025, organic users rose from 5,131 to 5,782 and new users from 5,134 to 5,754. Average engagement time went from 42 to 45 seconds and total events from 44,672 to 47,512.`,
          `Key events — the actions that matter most to the business — doubled from 1,582 to 3,153, a 100% increase. The share of users completing a key event grew 88%, from 20.13% to 37.78%. More visitors were taking the next step.`,
          `AI visibility grew fastest of all: over the last six months the site appeared in Google's generative AI features 9.42K times, up from 228 in the previous six months — roughly a fortyfold increase, putting Smoky Charcoal Chicken firmly in Perth's dinner conversation.`,
        ],
      },
    ],
    approach: [
      {
        title: 'Answer hungry questions',
        text: 'Rewrote pages around family meals, meat boxes and Halal chicken, with the answer up front.',
      },
      {
        title: 'Make the next step obvious',
        text: 'Cleaned up the fried chicken, kebab and lamb rib pages and kept ordering actions in view.',
      },
      {
        title: 'Measure what matters',
        text: 'Key events 1,582 → 3,153, key-event rate 20.13% → 37.78% and AI impressions 228 → 9.42K.',
      },
    ],
    focus: ['Conversion-focused content', 'Page rewriting', 'Clear order CTAs', 'AI SEO', 'Analytics'],
    cta: {
      title: 'Want Your Website to Bring in Orders, Not Just Visitors?',
      text: 'Smoky Charcoal Chicken did not need a new menu — it needed a website that guided hungry people to order. If traffic is not converting for you, let’s talk.',
      label: 'Get a free SEO consultation',
    },
    metaTitle: 'Smoky Charcoal Chicken Case Study: 2x Key Events | Spin Up',
    metaDescription:
      'How a Mirrabooka charcoal chicken shop doubled its website key events and grew Google AI impressions from 228 to 9.42K. Read the Spin Up case study.',
    featured: true,
  },
  {
    slug: 'pizza-box-banksia-grove-seo',
    image: '/assets/case-pizza-box.png',
    screenImage: '/assets/case-pizza-box-screen.jpg',
    title: 'Pizza Box Banksia Grove — Position 9 to 7.3',
    client: 'Pizza Box Banksia Grove',
    location: 'Banksia Grove, Perth',
    industry: 'Local pizza delivery',
    category: 'ai-seo',
    categoryLabel: 'AI SEO',
    tags: ['SEO', 'AI SEO', 'Content'],
    year: '2026',
    duration: '6 months',
    summary:
      'A Banksia Grove pizza shop climbed from average position 9 to 7.3, grew impressions to 141K and roughly doubled its Google AI impressions.',
    headline: 'Position 9 to 7.3: What a Banksia Grove Pizza Shop Learned About Being Found',
    intro: [
      `Two numbers tell this story. Over six months, Pizza Box Banksia Grove's average Google ranking improved from 9 to 7.3. And in the last three months, its Google AI mentions grew to 14.4K from 6.75K.`,
      `These figures reflect a pizza shop that had its menu, pricing and loyal local base sorted out. All it lacked was a way for the rest of Perth's north to discover it. Here is how we did it.`,
    ],
    results: [
      { value: '141K', label: 'Search impressions in 6 months' },
      { value: '9 → 7.3', label: 'Average Google position' },
      { value: '+113%', label: 'Google AI impressions' },
    ],
    dataNote,
    story: [
      {
        heading: 'Who was in the kitchen',
        paragraphs: [
          `Spin Up is a growth agency that helps local businesses get seen by Google and its AI systems. We work across SEO, AI SEO and natural-language writing, with clients in Australia, India and the US.`,
        ],
      },
      {
        heading: 'What we set out to cook up',
        paragraphs: [
          `Pizza Box delivers across Banksia Grove, Nollamara and Mirrabooka, with a menu built for family meals: pizza boxes and combos, large and small pizzas, garlic pizza, starters, sides, dessert and a Pizza to Home service.`,
          `The strategy was simple: climb the searches for “pizza delivery Banksia Grove”, “order pizza online” and “local pizza delivery”, give AI a good answer to quote when someone asks where to order, and make it all sound like the pizza shop it is.`,
        ],
      },
      {
        heading: 'Where things were going wrong',
        paragraphs: [
          `Position nine can look fine until you think about how people search. Very few scroll past the first few results, and the last spot on page one gets only a small share of clicks.`,
          `Large pizza companies spend far more on advertising than a local shop and take the prominent positions, even in the suburbs.`,
          `The website also had gaps. Information about the menu, delivery areas and local know-how existed, but it was not organised around the questions customers actually asked. And with few mentions in the AI tools people use to find dinner ideas, the shop was invisible to a growing audience.`,
        ],
      },
      {
        heading: 'How it turned out',
        paragraphs: [
          `We built content around local search behaviour. Instead of one keyword, we created topic clusters for fusion pizza, local delivery and online ordering, with an article for each. Butter chicken and tandoori paneer pizzas gave the shop something a chain could not offer, and an article on why independent restaurants beat corporate ones spoke to locals who like supporting small businesses. Each piece opened with a direct answer, ended with a plain-language FAQ section, kept details consistent and linked back to the official Pizza Box site so search engines could confirm a real local business.`,
          `Comparing the last six months with the six before them, searches grew 25% from 113K to 141K and average position improved from 9 to 7.3. Clicks stayed broadly flat at around 1.2K (1.22K vs 1.21K) while visibility climbed.`,
          `AI delivered the fastest growth: impressions in Google's generative AI features rose from 6.75K to 14.4K over the last three months versus the three before — about 113% more appearances in the answers locals read before they order.`,
        ],
      },
    ],
    approach: [
      {
        title: 'Build topic clusters',
        text: 'Fusion pizza, local delivery and online ordering each got their own articles, including butter chicken and tandoori paneer.',
      },
      {
        title: 'Prove it is local',
        text: 'Consistent details and links back to the official site helped Google confirm a genuine Banksia Grove business.',
      },
      {
        title: 'Track the lift',
        text: 'Impressions 113K → 141K, average position 9 → 7.3 and AI impressions 6.75K → 14.4K.',
      },
    ],
    focus: ['Local SEO', 'Fusion pizza content', 'FAQ sections', 'Internal linking', 'AI SEO', 'Rank tracking'],
    cta: {
      title: "Let's Put Your Business at the Top of the Menu",
      text: 'Pizza Box did not need a new recipe — it needed more visibility. If you want your business found in Google and AI answers, we would love to help.',
      label: 'Get your free SEO review',
    },
    metaTitle: 'Pizza Box Banksia Grove: Position 9 to 7.3 | Spin Up',
    metaDescription:
      'A Banksia Grove pizza shop moved up Google, grew impressions to 141K, and doubled its AI search visibility. Read the Spin Up case study.',
    featured: false,
  },
  {
    slug: 'good-vibes-pizza-seo',
    image: '/assets/case-good-vibes.png',
    screenImage: '/assets/case-good-vibes-screen.jpg',
    title: 'Good Vibes Pizza — 34 Ranking Keywords',
    client: 'Good Vibes Pizza',
    location: 'Southern River, Perth',
    industry: 'Handmade pizza & delivery',
    category: 'content',
    categoryLabel: 'Content',
    tags: ['SEO', 'AI SEO', 'Content', 'Local SEO'],
    year: '2026',
    duration: 'Ongoing',
    summary:
      'A Southern River pizza store went from nowhere to 34 ranking organic keywords, including four on page one and one in Google’s top three.',
    headline: 'Good Pizza, Good Vibes, Now Easy to Find on Google',
    intro: [
      `Check out how Spin Up helped Good Vibes Pizza in Southern River go from invisible to 34 ranking keywords — four on page one and one in Google's top three.`,
    ],
    results: [
      { value: '34', label: 'Ranking organic keywords' },
      { value: '4', label: 'Keywords on page one' },
      { value: 'Top 3', label: 'Best Google ranking' },
    ],
    dataNote,
    story: [
      {
        heading: 'Meet the team behind it',
        paragraphs: [
          `Spin Up is a digital marketing agency that puts local businesses in front of the customers already looking for them. We build natural search campaigns, optimise for AI search and write conversational content. We work with companies in Australia, India and the US, and every project comes with figures you can verify.`,
        ],
      },
      {
        heading: 'The objective',
        paragraphs: [
          `Good Vibes Pizza makes handmade pizzas, from classics to fusion favourites like butter chicken, peri peri chicken and tandoori chicken, with wings, sides, vegetarian and gluten-free options. It delivers around Southern River, including Thornlie, Harrisdale and Gosnells.`,
          `We wanted locals to find all of that. That meant ranking for the suburbs themselves, for signature pizzas people search by name and for the general “where should we order tonight” query.`,
        ],
      },
      {
        heading: 'The challenges',
        paragraphs: [
          `With a new website, you start from nothing. Google has no reason to trust it yet, no links point to it, and big pizza chains dominate the southern suburbs of Perth.`,
          `At the same time, there was a lot to work with: plenty of delivery suburbs to rank for and plenty of pizzas worth showcasing.`,
        ],
      },
      {
        heading: 'What we built — and what has returned',
        paragraphs: [
          `We gave every important search its own home: dedicated pages for each delivery suburb and for signature pizzas including the Hawaiian, Meat Lover, Pepperoni, The Works, The Vibes Special, butter chicken, peri peri and tandoori creations, and wings. Each page opens with a direct answer in friendly Australian English and closes with FAQs written the way customers actually ask. We also rewrote the Google Business Profile description in plain language and kept the Southern River address, opening hours and menu details consistent everywhere.`,
          `The score is starting to move. The site now ranks for 34 organic keywords: one in Google's top three, four more on page one, another four in positions 11–20 (ready to break into the top ten) and 18 within the top 50.`,
          `Authority is building too, with three backlinks from two referring domains — a solid start to the external validation Google values.`,
          `This is the beginning of a longer journey. Pages are in place and rankings are rising; every keyword that climbs from the top 50 into the top 20 brings Good Vibes closer to the dinner tables it is built for.`,
        ],
      },
    ],
    approach: [
      {
        title: 'A page per intent',
        text: 'Dedicated pages for each delivery suburb and signature pizza, from Hawaiian to butter chicken and peri peri.',
      },
      {
        title: 'Natural language everywhere',
        text: 'Answer-first copy, FAQ sections and a plain-English Google Business Profile description.',
      },
      {
        title: 'Build authority',
        text: 'Consistent address, hours and menu details, plus the first backlinks from two referring domains.',
      },
    ],
    focus: ['Local SEO', 'Location pages', 'Product pages', 'Google Business Profile', 'AI SEO', 'Link building'],
    cta: {
      title: 'Ready to Bring Good Vibes to Your Own Restaurant?',
      text: 'From a blank slate, Good Vibes is already showing up where hungry locals search. Launching a restaurant or local business? Let’s map out your first 90 days.',
      label: 'Book a free SEO strategy call',
    },
    metaTitle: 'Good Vibes Pizza SEO Case Study | Spin Up',
    metaDescription:
      'Good Vibes Pizza currently has one keyword in the top three of Google search and four keywords on the first page. Learn more about the Spin Up SEO case study here.',
    featured: false,
  },
  {
    slug: 'greenwood-pizza-seo',
    image: '/assets/case-greenwood-pizza.png',
    screenImage: '/assets/case-greenwood-pizza-screen.jpg',
    title: 'Greenwood Pizza — 350 Keywords, +51% Traffic',
    client: 'Greenwood Pizza',
    location: 'Greenwood, Perth',
    industry: 'Pizzeria, 25+ years in business',
    category: 'ai-seo',
    categoryLabel: 'AI SEO',
    tags: ['SEO', 'AI SEO', 'Content', 'Link building'],
    year: '2026',
    duration: 'Ongoing',
    summary:
      'A 25-year-old Perth pizzeria now ranks for 350 keywords, gets 51% more organic traffic and is cited by ChatGPT, Gemini and AI Mode.',
    headline: "25 Years of Pizza, Now Found by Google and AI",
    intro: [
      `Greenwood Pizza was already a Perth legend. We made sure it became a name that Google indexes and AI tools quote.`,
    ],
    results: [
      { value: '350', label: 'Ranking organic keywords' },
      { value: '+51%', label: 'More organic traffic' },
      { value: '16', label: 'AI mentions across platforms' },
    ],
    dataNote,
    story: [
      {
        heading: 'Who we are',
        paragraphs: [
          `Spin Up is a website design and development company that helps local businesses grow their visibility, trust and sales over time. We do local SEO for restaurants and service businesses, build brands that ChatGPT, Gemini and other AI tools can cite, and write websites that sound like humans.`,
        ],
      },
      {
        heading: 'The brief',
        paragraphs: [
          `Greenwood Pizza asked for something straightforward: a website as efficient as its kitchen. The restaurant offers traditional and gourmet pizzas, generous sides like lasagne and ribs, wings, combo meals and specialty orders, with gluten-free options across the menu.`,
          `Our goals were clear: rank more menu items on page one, attract more local searchers and get the brand mentioned in the AI answers people now start with.`,
        ],
      },
      {
        heading: 'Where the roadblocks were',
        paragraphs: [
          `Delivery and review sites dominate “pizza” searches thanks to their huge domains and vast listing networks, which makes it hard for a single restaurant to compete head-on.`,
          `There was also a content gap. People do not just search for “pizza” — they ask what to pair it with, which options suit dietary needs and what to order for a group. If Greenwood's site did not answer those questions, somebody else's would.`,
          `AI tools add a third challenge: they quote only a limited set of trusted sources.`,
        ],
      },
      {
        heading: 'What we did',
        paragraphs: [
          `We built content around Greenwood's real customer habits: guides to pairing pizzas with lasagne and ribs, the rise of gluten-free pizza, custom-made pizzas and the best wings and ribs for game day. Each guide opened with a straight answer, used easy-to-understand Australian English and closed with FAQs, then pointed readers back to the traditional and gourmet pizza menu so every article had a clear next step.`,
        ],
      },
      {
        heading: 'The proof',
        paragraphs: [
          `Rankings: the site now ranks for 350 organic keywords, with five in Google's top ten as of 12 October — two in the top three and three between positions four and ten.`,
          `Traffic: the November 2026 report shows organic traffic up 51% to 1.9K, supported by a backlink profile of 543 links from 340 referring domains that signals trust to Google.`,
          `AI visibility: Greenwood scores 35 for AI visibility with 16 mentions across platforms. Google AI Mode has mentioned the brand five times and Gemini six times, while ChatGPT cites two pages from the site.`,
          `The most interesting detail: when we looked at the sites AI tools draw on for Greenwood-related answers, the brand's own website ranked second with 10 mentions, ahead of Restaurant Guru's five. Only Uber Eats had more, at 12. A local pizza shop was sitting alongside the biggest delivery services.`,
        ],
      },
    ],
    approach: [
      {
        title: 'Content around real habits',
        text: 'Guides on lasagne and rib pairings, gluten-free pizzas, custom orders and game-day wings.',
      },
      {
        title: 'Answer first',
        text: 'Straight answers, everyday Australian English, FAQs and clear links to the traditional and gourmet menu.',
      },
      {
        title: 'Prove the visibility',
        text: '350 ranking keywords, 51% more organic traffic, 543 backlinks and 16 AI mentions across platforms.',
      },
    ],
    focus: ['Local SEO', 'Content guides', 'Gluten-free pages', 'Link building', 'AI visibility', 'Reporting'],
    cta: {
      title: 'Your Business Might Already Deserve a Better Spot',
      text: 'Greenwood Pizza had the reputation and the menu. It needed search visibility to match. If Google and AI barely mention your business, let’s change that.',
      label: 'Request a free search & AI visibility check',
    },
    metaTitle: 'Greenwood Pizza Case Study: 350 Keywords, 51% More Traffic',
    metaDescription:
      "Greenwood Pizza now ranks for 350 keywords, has five in Google's top 10, and is cited by ChatGPT and Gemini. See how Spin Up helped it get there.",
    featured: true,
  },
]

export const caseStudyCategories = [
  { id: 'all', label: 'All work' },
  { id: 'local-seo', label: 'Local SEO' },
  { id: 'ai-seo', label: 'AI SEO' },
  { id: 'content', label: 'Content' },
  { id: 'conversion', label: 'Conversion' },
]

export const getCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug)
