/* =====================================================================
   CHARITY ABOHI — PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to update the website's text,
   contact details, links, portrait and project information.

   Quick guide
   -----------
   • Replace the portrait  → set profile.portrait to your photo path
                             (e.g. "assets/img/charity-portrait.jpg") and
                             set profile.portraitIsPlaceholder to false.
   • Add your résumé PDF   → put the file in assets/ and set
                             profile.resumeUrl to its path. Leave it as ""
                             to show the built-in résumé snapshot instead.
   • Swap a project cover  → overwrite the image in assets/projects/<id>/
                             or point project.cover to a new image path.
   • Add a project screen  → add { src, label, alt, caption } to project.gallery.
   • Link a live website   → set url, linkLabel and linkSr on the project
                             instead of linking to Behance. 
   • Project order         → reorder the objects inside projects[].
   ===================================================================== */

window.PORTFOLIO = {
  /* ------------------------------------------------------------------
     1. PROFILE & CONTACT
     ------------------------------------------------------------------ */
  profile: {
    name: "Charity Abohi",
    roles: ["Product Designer", "UI/UX Designer", "Digital Experience Designer"],
    location: "Nigeria",
    availability: "Available for freelance & full-time opportunities",

    email: "charitydesign12@gmail.com",
    phoneDisplay: "+234 816 888 4379",
    phoneHref: "+2348168884379",

    /* Optional: pre-fills the subject and body when an email button is clicked */
    emailSubject: "Project inquiry — let's work together",
    emailBody:
      "Hi Charity,\n\nI came across your portfolio and would love to talk about a project.\n\nA little about the project:\n\n\nTimeline:\nBudget (optional):\n\nLooking forward to hearing from you,\n",

    /* Public profiles */
    behance: "https://www.behance.net/charityabohi",
    linkedin: "https://www.linkedin.com/in/charity-abohi-a67b89195",

    /* Hero / about copy */
    tagline: "Designing Digital Experiences That Solve Real Problems.",
    heroCopy:
      "I'm a Product Designer passionate about transforming complex problems into simple, intuitive and meaningful digital experiences.",
    heroIntro:
      "With a background in Law and around three years of experience, I bring structure, empathy and careful attention to detail to every product I design.",
    portrait: "assets/img/charity-portrait.jpg",
    portraitAlt: "Charity Abohi, Product Designer",
    portraitIsPlaceholder: false,

    /* Résumé / CV: the Resume links open this PDF in a new tab. Leave it
       empty ("") to show the built-in résumé snapshot dialog instead. */
    resumeUrl: "assets/Charity-Abohi-CV.pdf"
  },

  heroStats: [
    { value: "3", suffix: "+", label: "Years of design experience" },
    { value: "6", label: "Featured projects" },
    { value: "Law", label: "Background & training" }
  ],

  tickerItems: [
    "Product Design",
    "UI/UX Design",
    "User Research",
    "Wireframing & Prototyping",
    "Design Systems",
    "Journey Mapping",
    "Accessibility",
    "Mobile & Web Experiences"
  ],

  /* ------------------------------------------------------------------
     2. ABOUT
     ------------------------------------------------------------------ */
  about: {
    eyebrow: "About Me",
    title: "A designer with a legal mind and a people-first heart.",
    lede: "I make complex products feel clear, calm and human — grounded in research, shaped by structure and refined through iteration.",
    paragraphs: [
      "I'm Charity Abohi, a Product Designer and UI/UX Designer with a background in Law. My legal training taught me to think in structure, notice the details others miss and advocate for people — and I bring that same discipline to every product I design.",
      "Over the past three years, I've worked across mobile apps, web platforms, e-commerce and landing experiences — from smart rental and sustainable waste management to online retail, caregiving, events and nutrition. I love taking a messy, real-world problem and designing the simplest path through it."
    ],
    philosophy:
      "Great design feels effortless. It meets people where they are, respects their time and turns complexity into clarity.",
    pillars: [
      {
        icon: "scale",
        title: "Clarity from structure",
        text: "A legal background trains you to spot gaps, edge cases and ambiguity — and to bring order to complexity."
      },
      {
        icon: "heart",
        title: "People-first thinking",
        text: "I start with the people who will use the product: their goals, context, worries and everyday realities."
      },
      {
        icon: "sparkles",
        title: "Craft with purpose",
        text: "Every colour, label and interaction should earn its place. I sweat the details so the experience feels coherent."
      }
    ],
    beyondTitle: "Beyond the pixels",
    beyond: ["Reading, writing & research", "Mentoring emerging designers", "Based in Nigeria"]
  },

  /* ------------------------------------------------------------------
     3. SKILLS & TOOLS
     ------------------------------------------------------------------ */
  skills: {
    eyebrow: "Skills & Tools",
    title: "From the first question to the final pixel.",
    lead: "An end-to-end product design toolkit — grounded in research, structured thinking and careful craft. Here's what I bring to a project.",
    skillsTitle: "Design Skills",
    items: [
      {
        name: "User Research & Interviews",
        text: "Asking better questions, synthesising insights and turning them into product decisions."
      },
      {
        name: "UX Strategy & Problem Framing",
        text: "Defining the right problem, user flows, information architecture and scope."
      },
      {
        name: "Wireframing & Prototyping",
        text: "Moving quickly from low-fidelity structure to clickable, testable prototypes."
      },
      {
        name: "UI & Interaction Design",
        text: "Clean, accessible interfaces with clear hierarchy, rhythm and purposeful interaction."
      },
      {
        name: "Design Systems & Components",
        text: "Reusable patterns, typography, colour and components that keep products consistent."
      },
      {
        name: "Usability & Accessibility",
        text: "Designing for clarity, contrast, reachability and inclusive everyday use."
      },
      {
        name: "Journey Mapping & Card Sorting",
        text: "Visualising end-to-end experiences and organising information around real mental models."
      },
      {
        name: "Visual Identity & Branding",
        text: "Colour, typography and visual language that make products recognisable and trustworthy."
      }
    ],
    toolsTitle: "Tools I Use",
    toolsNote: "Case study documentation also draws on Notion, Google Docs and ChatGPT.",
    tools: [
      {
        name: "Figma",
        icon: "figma",
        role: "Interface design, prototyping & design systems"
      },
      {
        name: "FigJam",
        icon: "figjam",
        role: "Brainstorming, user flows & collaborative workshops"
      },
      {
        name: "Canva",
        icon: "canva",
        role: "Quick visuals, presentations & content design"
      }
    ]
  },

  /* ------------------------------------------------------------------
     4. DESIGN PROCESS
     ------------------------------------------------------------------ */
  process: {
    eyebrow: "Design Process",
    title: "A Design Process Built Around Real Problems",
    lead: "A flexible five-step process that keeps people at the centre — from the first question to the final validation.",
    steps: [
      {
        name: "Discover",
        icon: "compass",
        text: "I start by understanding people and the business — through research, interviews and observation — to surface real needs, pain points and opportunities."
      },
      {
        name: "Define",
        icon: "target",
        text: "I make sense of what I've learned: framing the core problem, mapping journeys and aligning on what success should look like."
      },
      {
        name: "Ideate",
        icon: "bulb",
        text: "I explore widely before narrowing down — sketches, flows, card sorting and collaborative sessions — to find the strongest direction."
      },
      {
        name: "Design",
        icon: "pen",
        text: "I turn wireframes into polished, accessible interfaces, build consistent components and bring ideas to life in prototypes."
      },
      {
        name: "Validate",
        icon: "badge",
        text: "I test with users, gather feedback and refine the details until the experience is clear, useful and ready to ship."
      }
    ]
  },

  /* ------------------------------------------------------------------
     5. SELECTED PROJECTS  (displayed in this exact order)
     ------------------------------------------------------------------ */
  work: {
    eyebrow: "Selected Projects",
    title: "Real problems, thoughtfully designed.",
    lead:
      "Six projects across mobile apps, web, e-commerce and sustainability — each grounded in research and shaped around the people who use it. Open any project to explore the full story or visit the live site.",
    behanceLabel: "View Behance profile"
  },

  projects: [
    {
      id: "rentease",
      name: "RentEase",
      subtitle: "Smart Rental Mobile App",
      category: "Mobile App · UI/UX Case Study",
      description:
        "A user-friendly rental mobile application designed to help users search and manage rental properties seamlessly, with a clean and modern experience.",
      role: "Product Designer",
      team: "Independent project",
      tools: "Figma, FigJam",
      cover: "assets/projects/rentease/cover.jpg",
      coverRatio: "1400 / 1050",
      coverAlt: "RentEase placeholder cover: a concept mobile rental app home screen titled Find your next home, with a verified 2-bedroom apartment listing and the RentEase wordmark",
      coverIsPlaceholder: true,
      placeholderNote:
        "Behance currently asks viewers to sign in before viewing this project's visuals, so the cover above is a replaceable concept placeholder. The button below opens the real case study on Behance.",
      behanceUrl:
        "https://www.behance.net/gallery/250908787/RentEase-Smart-Rental-Mobile-App-UIUX-Case-Study",
      gallery: []
    },
    {
      id: "ecoloop",
      name: "EcoLoop",
      subtitle: "Sustainable Waste Management",
      category: "Landing Page · Sustainability",
      recognition: "Selected among the Top 15 Real-World Solutions — Women Techsters Fellowship",
      description:
        "A landing page concept that connects SME factories across Africa with verified recyclers and buyers — helping them turn industrial waste into value while tracking their environmental impact.",
      role: "Product Designer",
      team: "Independent project",
      tools: "",
      cover: "assets/projects/ecoloop/cover.jpg",
      coverAlt:
        "EcoLoop Our Services section with six cards: Battery waste EPR, Waste Management, E-waste EPR, Tyre waste EPR, Recycler Registration and Plastic waste EPR",
      coverIsPlaceholder: false,
      placeholderNote: "",
      behanceUrl:
        "https://www.behance.net/gallery/251094997/ECOLOOP-Sustainable-Waste-Management",
      gallery: [
        {
          src: "assets/projects/ecoloop/hero.jpg",
          label: "Landing Page Hero",
          alt: "EcoLoop landing page with the badge Transforming Industrial Waste Management, the headline Turn Industrial Waste Into Revenue, and a full-width visual of a tree, a green recycling symbol and a city skyline",
          caption: "Landing hero — turning industrial waste into revenue for factories across Africa."
        },
        {
          src: "assets/projects/ecoloop/services.jpg",
          label: "Our Services",
          alt: "EcoLoop Our Services section with six cards covering battery waste, waste management, e-waste, tyre waste, recycler registration and plastic waste",
          caption: "Our Services — six clear pathways for waste and recycling."
        },
        {
          src: "assets/projects/ecoloop/listings.jpg",
          label: "Marketplace",
          alt: "EcoLoop Popular Listings marketplace showing steel scrap, corrugated cardboard, copper wire and industrial waste",
          caption: "Popular Listings — a marketplace for materials ready for recycling."
        }
      ]
    },
    {
      id: "zavixo",
      name: "Zavixo",
      subtitle: "Event Booking App",
      category: "Mobile App · Event Tech",
      description:
        "An event booking app that brings local events into one trusted platform, making discovery simple and reliable. Event information is presented in a clear, structured and scannable way, so users understand the key details at a glance.",
      role: "Product Designer",
      team: "Team of 3 designers",
      tools: "Figma, FigJam",
      cover: "assets/projects/zavixo/cover.jpg",
      coverAlt:
        "Zavixo event app shown on a tilted phone beside an upright phone displaying the purple Zavixo splash screen, on a light grey background",
      coverIsPlaceholder: false,
      placeholderNote: "",
      behanceUrl: "https://www.behance.net/gallery/259520559/Zavixo",
      gallery: [
        {
          src: "assets/projects/zavixo/research.jpg",
          label: "Key Insights",
          alt: "Zavixo Key Insights slide with findings from user research arranged in columns alongside feature takeaways",
          caption: "Key insights — synthesising research into clear patterns and opportunities."
        },
        {
          src: "assets/projects/zavixo/user-flow.jpg",
          label: "User Flow",
          alt: "Zavixo User Flow diagram showing how a user discovers an event, views details, completes authentication, buys a ticket and receives confirmation",
          caption: "User flow — mapping how people discover events, book tickets and get confirmation."
        },
        {
          src: "assets/projects/zavixo/components.jpg",
          label: "Components",
          alt: "Zavixo Components sheet showing buttons, event cards, seat booking, login, banner, text fields, checkboxes, radio buttons, avatars and progress indicators",
          caption: "Components — a consistent, reusable interface kit."
        },
        {
          src: "assets/projects/zavixo/screens.jpg",
          label: "High-Fidelity Screens",
          alt: "Zavixo High Fidelity Screens showing onboarding, event discovery, event details, seat booking, checkout, tickets, settings and notifications",
          caption: "High-fidelity screens — the final app experience."
        }
      ]
    },
    {
      id: "tendali",
      name: "Tendali",
      subtitle: "AI-Powered Caregiving App",
      category: "Mobile App · Health & Caregiving",
      description:
        "Tendali is a thoughtfully designed caregiving platform that connects families with trusted caregivers, making access to quality care simpler, safer and more human-centred.",
      role: "Product Designer",
      team: "Team of 5 designers",
      tools: "Figma, Notion, ChatGPT, Google Docs",
      extraMeta: [
        { label: "Duration", value: "14 weeks" },
        { label: "Screens", value: "52" }
      ],
      cover: "assets/projects/tendali/cover.jpg",
      coverAlt:
        "Tendali UX case study cover with the Tendali heart logo, the line An AI Powered Caregiving App, and two phone mockups showing the splash screen and caregiver home screen",
      coverIsPlaceholder: false,
      placeholderNote: "",
      behanceUrl: "https://www.behance.net/gallery/241814539/UX-Case-Study-For-Tendali",
      gallery: [
        {
          src: "assets/projects/tendali/hero.jpg",
          label: "Title & Team",
          alt: "Tendali UX case study title slide showing the Tendali logo, two phone mockups, tool icons for Figma, Notion, Behance and ChatGPT, five designer credits, a duration of 14 weeks and 52 screens",
          caption: "Title & team — a 14-week UX case study by five designers, covering 52 screens."
        },
        {
          src: "assets/projects/tendali/research.jpg",
          label: "Survey Insights",
          alt: "Tendali research slides with a bar chart of survey respondents by age and a donut chart showing how people find caregivers",
          caption: "Survey insights — understanding who gives and receives care, and how caregivers are found."
        },
        {
          src: "assets/projects/tendali/journey-map.jpg",
          label: "Journey Map",
          alt: "Tendali journey map with rows for actions, feelings, pain points and opportunities across creating an account, finding caregivers, comparing candidates, selecting a caregiver and reaching out",
          caption: "Journey map — actions, feelings, pain points and opportunities across the caregiving journey."
        },
        {
          src: "assets/projects/tendali/onboarding.jpg",
          label: "Splash & Onboarding",
          alt: "Tendali splash and onboarding screens with the messages Life Just Got Easier, Caregiving & More and Vetted & Trusted",
          caption: "Splash & onboarding — a warm, trust-building first impression."
        },
        {
          src: "assets/projects/tendali/home-screens.jpg",
          label: "Home Screens",
          alt: "Tendali home screens showing care categories, caregiver search results and featured caregiver listings with Book Now buttons",
          caption: "Home screens — browsing categories and booking caregivers."
        },
        {
          src: "assets/projects/tendali/ui-screens.jpg",
          label: "UI Screens",
          alt: "Tendali app screens covering sign up, category lists, chat, caregiver profiles, booking, payment and settings",
          caption: "UI screens — chat, caregiver profiles, booking and payments."
        }
      ]
    },
    {
      id: "choprite",
      name: "Choprite",
      subtitle: "Nutritional App",
      category: "Mobile App · Health & Nutrition",
      description:
        "Choprite is a nutritional app designed to help people make informed food choices. It combines personalised meal plans, a food diary, progress tracking and dietary recommendations tailored to each user's lifestyle and health goals.",
      role: "Product Designer",
      team: "Team of 6 designers",
      tools: "",
      cover: "assets/projects/choprite/cover.jpg",
      coverAlt:
        "Choprite Exercise History screens — Workout History, Progress Tracker and Weight Loss Tracker — on a bright blue background",
      coverIsPlaceholder: false,
      placeholderNote: "",
      behanceUrl:
        "https://www.behance.net/gallery/222807581/CHOPRITE-NUTRITIONAL-APPMAIN-SCREENS",
      gallery: [
        {
          src: "assets/projects/choprite/cover.jpg",
          label: "Exercise History",
          alt: "Choprite Exercise History screens showing Workout History, Progress Tracker and Weight Loss Tracker on a bright blue background",
          caption: "Exercise history — workout history, daily activity and weight-loss tracking."
        },
        {
          src: "assets/projects/choprite/food-diary.jpg",
          label: "Food Diary",
          alt: "Choprite Food Diary screens showing a daily calorie and macronutrient dashboard, logged meals and a food search screen",
          caption: "Food diary — daily calories, macros and logged meals."
        },
        {
          src: "assets/projects/choprite/activity-levels.jpg",
          label: "Activity Levels",
          alt: "Choprite Activity Level screens with a questionnaire, an exercise illustration, goal selection and current habits check-ins",
          caption: "Activity levels — shaping plans around everyday routine."
        },
        {
          src: "assets/projects/choprite/meal-planning.jpg",
          label: "Meal Planning",
          alt: "Choprite Meal Planning screens showing breakfast, lunch and dinner plans, a dietary filter and a recommended meal plan",
          caption: "Meal planning — tailored recommendations and dietary filters."
        },
        {
          src: "assets/projects/choprite/find-food.jpg",
          label: "Find Food",
          alt: "Choprite Find Food screens showing food search, nutrition details for an egg dish and a Nutritional Information library of meal cards",
          caption: "Find food — searching foods and understanding their nutrition."
        },
        {
          src: "assets/projects/choprite/progress-tracker.jpg",
          label: "Progress Tracker",
          alt: "Choprite Progress Tracker screens with a calorie tracker bar chart, daily history and weigh-in trend screens",
          caption: "Progress tracker — following calories and weight over time."
        }
      ]
    },
    {
      id: "amrite",
      name: "Amrite Collections",
      subtitle: "Luxury Jewellery & Accessories E-Commerce",
      category: "E-Commerce Website · Jewellery & Fashion",
      description:
        "An e-commerce website for Amrite Collections, a Nigerian royal-classic jewellery and accessories boutique in Ibadan. The storefront brings nine curated collections — necklaces, earrings, bracelets, bangles, rings, wristwatches, perfumes, brooches and fashion accessories — into a clear, elegant shopping experience with product pages, a wishlist and bag, and personal ordering through WhatsApp.",
      role: "Product Designer",
      team: "",
      tools: "",
      extraMeta: [{ label: "Live at", value: "amritecollections.vercel.app" }],
      cover: "assets/projects/amrite/cover.jpg",
      coverWidth: 1440,
      coverHeight: 900,
      coverRatio: "1440 / 900",
      coverAlt:
        "Amrite Collections home page: the headline Timeless Elegance. Beautifully Yours. in deep burgundy on a cream background beside gold hoop earrings in an arched frame on a plum background",
      coverIsPlaceholder: false,
      placeholderNote: "",
      behanceUrl: "https://amritecollections.vercel.app/index.html",
      linkLabel: "Visit Live Site",
      linkSr: " for Amrite Collections (opens in a new tab)",
      gallery: [
        {
          src: "assets/projects/amrite/hero.jpg",
          label: "Home Page",
          alt: "Amrite Collections home page hero with the headline Timeless Elegance. Beautifully Yours., Explore Collection and Shop Now buttons, and gold hoop earrings in an arched frame on a deep plum panel",
          caption: "Home page — a burgundy-and-gold hero that leads with the brand promise and the collection."
        },
        {
          src: "assets/projects/amrite/categories.jpg",
          label: "Shop by Collection",
          alt: "Amrite Collections Explore Our Collections section with category cards showing gold necklaces, ornate earrings and a gold bangle with black stones",
          caption: "Explore Our Collections — nine curated categories, from necklaces and earrings to perfumes and fashion accessories."
        },
        {
          src: "assets/projects/amrite/collections.jpg",
          label: "Collections Page",
          alt: "Amrite Collections page banner reading Our Collections, a row of nine category filters, and the start of the Necklaces collection",
          caption: "Collections — a dedicated page for each of the nine categories."
        },
        {
          src: "assets/projects/amrite/product.jpg",
          label: "Product Page",
          alt: "Amrite Collections product page for Quality Earrings priced at 5,500 naira, with a large product photo, Add to Bag and Order on WhatsApp buttons, and a You May Also Like section",
          caption: "Product page — photography, price and availability with Add to Bag and Order on WhatsApp actions."
        },
        {
          src: "assets/projects/amrite/story.jpg",
          label: "Brand Story",
          alt: "Amrite Collections About Us page banner reading Elegance, Within Your Reach. above the start of The Art of Everyday Elegance story section",
          caption: "About — the brand story and philosophy behind Amrite Collections."
        },
        {
          src: "assets/projects/amrite/mobile.jpg",
          label: "Mobile Home",
          alt: "Amrite Collections home page on a mobile phone with a compact header, the Timeless Elegance. Beautifully Yours. headline, stacked Explore Collection and Shop Now buttons, and the gold hoop earring image below",
          caption: "Mobile — the responsive home page, built for browsing and ordering on WhatsApp on the go."
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------
     6. CONTACT
     ------------------------------------------------------------------ */
  contact: {
    eyebrow: "Let's Talk",
    heading: "Have a Project in Mind? Let's Create Something Meaningful.",
    text:
      "I'm open to freelance projects and full-time opportunities. Whether you're starting from scratch or refining an existing product, tell me what you're building — I'd love to help make it clear, useful and memorable."
  },

  /* ------------------------------------------------------------------
     7. RÉSUMÉ SNAPSHOT (fallback dialog, shown only when
        profile.resumeUrl is empty). Mirrors assets/Charity-Abohi-CV.pdf.
     ------------------------------------------------------------------ */
  resume: {
    summary:
      "Product Designer with 3+ years of experience creating web and mobile digital products. Experienced across UX research, user flows, wireframing, prototyping, usability testing, design systems, responsive design and accessibility. Proficient in Figma and focused on building clear, inclusive, and user-centered experiences that solve real problems.",
    facts: [
      { label: "Experience", value: "3+ years" },
      { label: "Based in", value: "Ibadan, Oyo State, Nigeria" },
      { label: "Education", value: "LL.B, Ambrose Alli University (2011)" },
      { label: "Availability", value: "Freelance & full-time" }
    ],
    strengths: [
      "UX Research",
      "User Flows",
      "Information Architecture",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
      "Design Systems",
      "Responsive Design",
      "Accessibility",
      "Interaction Design",
      "Visual Design"
    ],
    tools: ["Figma", "FigJam", "Canva", "CorelDRAW", "Adobe Photoshop"]
  },

  /* ------------------------------------------------------------------
     8. FOOTER
     ------------------------------------------------------------------ */
  footer: {
    tagline:
      "Product Designer, UI/UX Designer and Digital Experience Designer crafting clear, human-centred products from Nigeria."
  }
};
