/*
  ONE PLACE FOR ALL NEW CONTENT
  ------------------------------------------------------------------
  Edit the words, image paths, links and gallery items here.
  The components read this file, so you never need to touch HTML.
  Anything marked TODO_FILL_ME is a placeholder that still needs
  real information from Lencho.
*/
window.PORTFOLIO_CHAPTERS = {
  ribbon: {
    text: "Selected for the EAII Incubation Cohort",
    shortText: "Selected for EAII Incubation",
    anchor: "eaii-incubation",
    icon: "spark"
  },

  latest: {
    eyebrow: "Latest",
    title: "Recent chapters",
    intro: "New rooms, new people, new work. Start here.",
    cards: [
      {
        kicker: "Selected",
        title: "EAII Incubation",
        text: "Chosen for the Incubation Cohort at the Ethiopian Artificial Intelligence Institute with Blind-Tech.",
        anchor: "eaii-incubation",
        image: {
          src: "images/new%20images/eaii%20incubation.jpg",
          width: 900,
          height: 500,
          alt: "EAII Incubation cohort"
        }
      },
      {
        kicker: "First place",
        title: "Innovation Competition for the Agriculture",
        text: "First place at the Russian government's 5-day agriculture hackathon with my field monitoring robots.",
        anchor: "russia",
        image: {
          src: "images/chapters/latest-russia.webp",
          width: 800,
          height: 1067,
          alt: "Lencho Taye at the Innovation Competition for the Agriculture"
        }
      },
      {
        kicker: "November 2026",
        title: "CPHIA 2026",
        text: "Delegate and presenter at Africa's biggest public health science gathering.",
        anchor: "cphia",
        image: {
          src: "images/chapters/latest-cphia.webp",
          width: 800,
          height: 1067,
          alt: "CPHIA 2026 in Addis Ababa"
        }
      },
      {
        kicker: "November 2026",
        title: "YPC 2026",
        text: "Invited to the African Union for the Africa CDC Youth Pre Conference.",
        anchor: "ypc",
        image: {
          src: "images/chapters/latest-ypc.webp",
          width: 800,
          height: 1067,
          alt: "Africa CDC Youth Pre Conference 2026 at the African Union"
        }
      }
    ]
  },

  nav: [
    { label: "Russia", anchor: "russia" },
    { label: "CPHIA", anchor: "cphia" },
    { label: "YPC", anchor: "ypc" },
    { label: "Projects", anchor: "projects-try" },
    { label: "Research", anchor: "research" },
    { label: "Hackathons", anchor: "hackathons" },
    { label: "EAII", anchor: "eaii-incubation" }
  ],

  chapters: [
    {
      id: "russia",
      type: "event",
      tone: "gold",
      label: "Innovation Competition for the Agriculture",
      title: "First Place at the Innovation Competition for the Agriculture",
      meta: ["Russian government competition", "5-day hackathon", "Astrakhan, Russia"],
      story: "I joined a five-day agriculture hackathon run by the Russian government for talented Ethiopian youths. The goal was simple and hard at the same time: build projects that solve real agriculture problems in Ethiopia, under pressure, with five days on the clock. My team and I built field monitoring robots and hardware. They watch a farm field on their own, look for insects, apply insecticide when it is needed, water the soil, and send the owner a daily update. I won first place in the competition and earned a diploma from V.N. Tatishchev Astrakhan State University, one of the organizations collaborating on it. I also stood in front of Russian tech companies and education leaders and presented EAGLOPEN, our student led STEM nonprofit from Ethiopia, together with my research work. Many of them showed strong interest in working with us.",
      stats: [
        { value: "1st", label: "place" },
        { value: "5", label: "day hackathon" },
        { value: "EAGLOPEN", label: "presented" },
        { value: "Research", label: "presented" }
      ],
      badge: { title: "1st Place", subtitle: "Innovation Competition for the Agriculture" },
      backdrop: {
        src: "images/chapters/russia-backdrop.webp",
        width: 960,
        height: 1280,
        alt: "Innovation Competition for the Agriculture backdrop"
      },
      gallery: [
        { src: "images/new%20images/russia-presentation1.jpg", width: 1200, height: 900, alt: "Lencho Taye presenting at the Innovation Competition for the Agriculture", caption: "Presenting" },
        { src: "images/new%20images/russia-presentation2.jpg", width: 1200, height: 900, alt: "Lencho Taye presenting at the Innovation Competition for the Agriculture", caption: "Presenting my work" },
        { src: "images/new%20images/russia-competition.jpg", width: 1200, height: 900, alt: "Lencho Taye at the Innovation Competition for the Agriculture venue", caption: "At the competition" },
        { src: "images/new%20images/russia-competition1.jpg", width: 1200, height: 900, alt: "Lencho Taye with participants at the Innovation Competition for the Agriculture", caption: "With participants" }
      ],
      video: {
        status: "local",
        title: "Innovation Competition for the Agriculture",
        note: "The field monitoring robots, the hardware, and the first place win, on video.",
        src: "images/new%20images/Lencho%20AgroInnovations.mp4",
        url: null,
        poster: {
          src: "images/new%20images/russia-presentation1.jpg",
          width: 1200,
          height: 900,
          alt: "Lencho Taye presenting at the Innovation Competition for the Agriculture"
        }
      },
      eaglopen: {
        title: "EAGLOPEN Science and Technology Organization",
        text: "A student led STEM nonprofit from Ethiopia. We teach, we build, and we make room for young people.",
        href: "https://eaglopen.org",
        cta: "Visit eaglopen.org"
      },
      galleryTitle: "From the competition"
    },

    {
      id: "cphia",
      type: "event",
      tone: "gold",
      label: "November 2026",
      title: "Delegate and Presenter, CPHIA 2026",
      meta: ["23 to 27 November 2026", "Addis International Convention Center, Addis Ababa"],
      story: "In November 2026 I walked into the Addis International Convention Center as a delegate at CPHIA, the Conference on Public Health in Africa. My abstract had been accepted, and I presented it in front of scientists from more than 135 countries. Around 70 heads of state and government, along with ministers, were part of the gathering. It is Africa's biggest public health science meeting, and for a student from Adama it was one of the best weeks of my life. I listened more than I spoke. I bring what I learned back to EAGLOPEN and to my research.",
      stats: [
        { value: "135", suffix: "+", label: "countries" },
        { value: "70", label: "leaders and ministers" },
        { value: "5", label: "days" },
        { value: "1", label: "abstract presented" }
      ],
      backdrop: {
        src: "images/chapters/cphia-backdrop.webp",
        width: 1086,
        height: 1448,
        alt: "CPHIA 2026 at the Addis International Convention Center"
      },
      gallery: [
        { src: "images/new%20images/cphia1.jpg", width: 1200, height: 900, alt: "Lencho Taye at the International Conference on Public Health in Africa", caption: "At CPHIA 2025" },
        { src: "images/new%20images/cphia-flag.jpg", width: 1200, height: 900, alt: "Lencho Taye at CPHIA 2025", caption: "Africa CDC, Durban" }
      ],
      abstract: {
        title: "Responsible AI in African Health",
        text: "I built a prototype-stage cervical cancer screening device that uses acetic acid together with AI to identify cervical cancer at its earliest stage.",
        note: "Prototype stage, presented at CPHIA 2026."
      },
      video: {
        status: "embed",
        title: "CPHIA 2026 highlights",
        note: "From the conference floor at Africa's biggest public health meeting.",
        youtubeId: "uZVLp4bAdQQ",
        url: "https://youtu.be/uZVLp4bAdQQ",
        poster: {
          src: "images/new%20images/cphia1.jpg",
          width: 1200,
          height: 900,
          alt: "Lencho Taye at CPHIA 2025"
        }
      },
      galleryTitle: "From CPHIA"
    },

    {
      id: "ypc",
      type: "event",
      tone: "green",
      label: "November 2026",
      title: "YPC 2026 at the African Union",
      meta: ["22 November 2026", "African Union, Addis Ababa"],
      story: "One day before CPHIA, I was invited to the African Union for the Africa CDC Youth Pre Conference. Young people from across Africa sat in one room to talk about our own future. The aim was to help shape the future of African youth, and the room was full of people who intend to do it. I went to listen, to speak, and to carry the voice of EAGLOPEN students with me. It was a short gathering, one day, but a valuable one. Being under the roof of the African Union makes the work feel bigger than any one of us. I left with new friends, new questions and a clearer sense of what I want to build at home.",
      stats: [
        { value: "1", label: "day" },
        { value: "African Union", label: "headquarters" },
        { value: "Across Africa", label: "delegates" }
      ],
      backdrop: {
        src: "images/chapters/ypc-backdrop.webp",
        width: 1086,
        height: 1448,
        alt: "Africa CDC Youth Pre Conference 2026 at the African Union"
      },
      gallery: [
        { src: "images/new%20images/ypc1.jpg", width: 1200, height: 900, alt: "Lencho Taye at the Africa CDC Youth Pre Conference", caption: "At YPC 2026" },
        { src: "images/new%20images/ypc2.jpg", width: 1200, height: 900, alt: "Lencho Taye at the Africa CDC Youth Pre Conference", caption: "Youth Pre Conference" },
        { src: "images/new%20images/ypc3.jpg", width: 1200, height: 900, alt: "Lencho Taye at the Africa CDC Youth Pre Conference", caption: "At the conference" },
        { src: "images/new%20images/ypc4.jpg", width: 1200, height: 900, alt: "Lencho Taye at the African Union during the Africa CDC Youth Pre Conference", caption: "African Union" },
        { src: "images/new%20images/ypc-with-delegates1.jpg", width: 1200, height: 900, alt: "Lencho Taye with delegates at the Youth Pre Conference", caption: "With delegates" },
        { src: "images/new%20images/ypc-with-delegates2.jpg", width: 1200, height: 900, alt: "Lencho Taye with delegates at the Youth Pre Conference", caption: "With delegates" },
        { src: "images/new%20images/ypc-with-people.jpg", width: 1200, height: 900, alt: "Lencho Taye with participants at the Youth Pre Conference", caption: "With participants" }
      ],
      video: {
        status: "embed",
        title: "YPC 2026 at the African Union",
        note: "The Youth Pre Conference session, recorded live.",
        youtubeId: "WTd65rWUcdo",
        url: "https://www.youtube.com/live/WTd65rWUcdo",
        poster: {
          src: "images/new%20images/ypc1.jpg",
          width: 1200,
          height: 900,
          alt: "Lencho Taye at the African Union"
        }
      },
      galleryTitle: "From the African Union"
    },

    {
      id: "projects-try",
      type: "projects",
      tone: "azure",
      label: "Built and live",
      title: "Projects you can try yourself",
      story: "I like to build things that leave my laptop and reach real people. Here are two of them. One is a pharmacy that makes buying medicine easier. The other is a plant archive that keeps traditional medicinal knowledge in Afaan Oromo, Amharic, English and scientific names. Both are open for you to touch. Use the links, try the searches, switch the languages. If a site blocks the small preview window, the button below it will take you to the real thing.",
      projects: [
        {
          title: "ePharmacy",
          story: "A digital pharmacy I built to make buying medicine easier. Open it and see how it works.",
          liveUrl: "https://harambe-pharmacy.pages.dev",
          liveLabel: "Open live site",
          tech: ["Tech stack to be added."],
          screenshot: null,
          whatToTry: [
            "First thing to try: to be added.",
            "Second thing to try: to be added.",
            "Third thing to try: to be added."
          ],
          todo: "TODO_FILL_ME: tech stack, real features for the what to try list, and a screenshot."
        },
        {
          title: "Arsi Bale Mountains Flora Archive",
          story: "A research platform that records traditional medicinal plant knowledge in Afaan Oromo, Amharic, English and scientific names. I built it with my sister Derartu Taye. It is backed by the Ethiopian Biodiversity Institute, EAGLOPEN and Madda Walabu University.",
          liveUrl: "https://ebi-mwu.pages.dev",
          liveLabel: "Open live site",
          tech: ["Web platform.", "Exact stack to be added."],
          screenshot: {
            src: "images/chapters/flora-preview.webp",
            width: 1200,
            height: 844,
            alt: "Screenshot of the Arsi Bale Mountains Flora Archive home page"
          },
          whatToTry: [
            "Search for a plant in the archive.",
            "Switch between Afaan Oromo, Amharic and English.",
            "Read the scientific name on a plant record."
          ],
          todo: null
        }
      ]
    },

    {
      id: "research",
      type: "research",
      tone: "teal",
      label: "In development",
      title: "VIA+AI cervical cancer screening",
      story: "I am building a low cost screening tool for cervical cancer. It pairs a simple VIA test with an AI model that runs on the phone of a health worker, offline. The goal is not a fancy laboratory. The goal is a test that can reach a woman in a rural health center while she is still standing in front of the health worker. This is early work. I share the shape of it here, not the inside details.",
      why: "This research is personal. Cervical cancer has affected my family, and I do not want another family to go through the same pain because a test came too late or too far away.",
      problem: "Cervical cancer is the leading cancer killer of women in Ethiopia, about 7,000 lives a year, yet it is one of the most preventable cancers. Women in rural areas have almost no access to screening.",
      howTestWorks: "The WHO recommends VIA, Visual Inspection with Acetic Acid. A weak acetic acid solution is put on the cervix. Abnormal cells turn white within about 60 seconds. The weakness is that it depends on the clinician, and accuracy can range from about 50 to 90 percent.",
      system: [
        { step: "1", title: "Mount", text: "A low cost 3D printed mount with a green LED ring attaches to the speculum and to any Android phone." },
        { step: "2", title: "Capture", text: "The health worker takes a photo after the acid test." },
        { step: "3", title: "Analyze", text: "An AI model runs offline on the phone in about two seconds." },
        { step: "4", title: "Decide", text: "The app shows PASS or REFER with a heat map that shows what the model looked at." }
      ],
      cost: "Target hardware cost: under 30 dollars.",
      status: {
        title: "In development",
        verified: false,
        facts: [
          "Formal research authorization secured.",
          "Research mentor: Dr. Tadele Negash Gemeda.",
          "Electronics lab access granted."
        ],
        next: ["Ethics approval", "Collecting images", "Validation study against expert VIA and pathology"]
      },
      roadmap: {
        title: "8 week roadmap",
        phases: [
          { name: "Foundation", tasks: ["Ethics", "Literature", "Hardware design"] },
          { name: "Build and Collect", tasks: ["Prototype", "Images", "Model training"] },
          { name: "Validate and Ship", tasks: ["Validation study", "Analysis", "Results"] }
        ]
      },
      targets: {
        title: "WHO benchmarks",
        note: "These are targets, not results.",
        items: [
          { label: "Sensitivity", value: "Above 80 percent" },
          { label: "Specificity", value: "Above 85 percent" }
        ]
      },
      privacyNote: "Technical details available on request.",
      mediaNote: "Prototype VIA+AI screening setup.",
      backdrop: null,
      images: [
        { src: "images/new%20images/cervical%20cancer.jpeg", width: 701, height: 438, alt: "VIA+AI cervical cancer screening prototype", caption: "VIA+AI screening prototype" }
      ],
      gallery: []
    },

    {
      id: "hackathons",
      type: "hackathons",
      tone: "azure",
      label: "Programs",
      title: "Hackathons and programs",
      story: "I keep showing up where builders meet. AddisCoder taught me algorithms with Professor Jelani Nelson from UC Berkeley in Addis Ababa. Dev3pack pushed me through a hackathon with a team and a clock. At the EAII Summer Camp and the TAIK AI Camp I learned from people who build AI every day. I have taken part in other international hackathons too. Each one taught me the same lesson in a different way: ship fast, listen well, and stay humble in a room full of people who know more than you do.",
      note: "I have taken part in other international hackathons too.",
      introGallery: [
        { src: "gallery/web/daniel_lencho.jpg", width: 1200, height: 1600, alt: "Lencho Taye with Daniel at AddisCoder", caption: "With Daniel" },
        { src: "gallery/web/bro_me.jpg", width: 1200, height: 1600, alt: "Lencho Taye with his brother at AddisCoder", caption: "Me and my bro" },
        { src: "gallery/web/addiscoderteam.jpg", width: 1600, height: 1200, alt: "The AddisCoder team", caption: "AddisCoder team" },
        { src: "gallery/web/alex_lencho.jpg", width: 1200, height: 1600, alt: "Lencho Taye with Alex at AddisCoder", caption: "With Alex" },
        { src: "gallery/web/sonika_lencho.jpg", width: 1200, height: 1600, alt: "Lencho Taye with Sonika at AddisCoder", caption: "With Sonika" }
      ],
      cards: [
        {
          title: "AddisCoder",
          caption: "Algorithms in Addis Ababa.",
          text: "I studied algorithms under Professor Jelani Nelson of UC Berkeley in Addis Ababa.",
          images: [
            { src: "images/new%20images/addiscoder-dorm1.jpg", width: 1200, height: 900, alt: "Lencho Taye at the AddisCoder 2024 summer program", caption: "AddisCoder 2024" },
            { src: "images/new%20images/addiscoder-dorm2.jpg", width: 1200, height: 900, alt: "Lencho Taye during the AddisCoder 2024 summer program", caption: "AddisCoder 2024" }
          ]
        },
        {
          title: "Dev3pack hackathon",
          caption: "Built with a team and a clock.",
          text: "A hackathon where the work had to ship under pressure.",
          images: [
            { src: "images/new%20images/dev3pack.jpeg", width: 400, height: 400, alt: "Lencho Taye at the Dev3pack hackathon", caption: "Dev3pack hackathon" }
          ]
        },
        {
          title: "EAII Summer Camp",
          caption: "AI at the Ethiopian Artificial Intelligence Institute.",
          text: "A summer camp with people who build AI every day.",
          images: [
            { src: "images/new%20images/eaii%20summer%20camp.jpg", width: 2048, height: 1523, alt: "Lencho Taye at the EAII Summer Camp", caption: "EAII Summer Camp" }
          ]
        },
        {
          title: "TAIK AI Camp",
          caption: "Learning AI in a camp setting.",
          text: "An AI camp with lessons and hands on work.",
          images: [
            { src: "achiev-lead/TAIK.png", width: 2048, height: 2048, alt: "TAIK Pan-African AI Camp logo", caption: "TAIK AI Camp" }
          ]
        }
      ]
    },

    {
      id: "eaii-incubation",
      type: "eaii",
      tone: "gold",
      label: "Selected",
      title: "EAII Incubation",
      story: "I was selected for the Incubation Cohort of the Ethiopian Artificial Intelligence Institute for my Blind-Tech project. Blind-Tech is work I did with blind people, built as more than seven sub projects. With it I won the STEM science and engineering fair representing STEMpower, then took it to the national stage and won the national science and engineering competition. The impact is real because it was shaped together with blind users, not just for them. In the incubation I am turning it into a final product. Incubation is where an idea meets real users, real feedback and real deadlines. I am taking this slowly and seriously.",
      projectName: "Blind-Tech",
      steps: [
        { name: "Idea", note: "Blind-Tech, 7+ sub projects built with blind users" },
        { name: "Incubation", note: "Ethiopian Artificial Intelligence Institute" },
        { name: "Final product", note: "" }
      ],
      image: {
        src: "images/new%20images/eaii%20incubation.jpg",
        width: 900,
        height: 500,
        alt: "EAII Incubation cohort"
      }
    }
  ]
};
