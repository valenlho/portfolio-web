/**
 * Portfolio Data Source — Valentica Ongke (Valen)
 * Edit this file to update any text, links, or image paths across the portfolio.
 */

const PORTFOLIO_DATA = {
  personal: {
    fullName: "Valentica Ongke",
    preferredName: "Valen",
    role: "Junior Product Designer",
    focus: "Mobile (iOS) & Web Product Design",
    location: "Bali, Indonesia",
    statusBadge: "Open to Remote & Junior Product Roles",
    email: "valentica.ongke@gmail.com",
    linkedin: "https://www.linkedin.com/in/valentica-ongke",
    resumeUrl: "assets/Valentica-Ongke-Resume.pdf",
    heroHeadline: "I design for moments that already feel like a lot.",
    heroBio: "I’m Valen. With experience from Apple Developer Academy Indonesia (iOS & Swift) and prior roots in culinary operations and corporate insurance broking, I turn overwhelming, high-friction problems into calm, usable products that people can trust.",
    quickStats: [
      { label: "Background", value: "Apple Developer Academy" },
      { label: "Toolkit", value: "Figma, Swift, SwiftUI, iOS HIG" },
      { label: "Focus", value: "Mobile UX, Design Systems, Prototyping" }
    ]
  },

  projects: [
    {
      id: "jagakin",
      title: "JagaKin",
      subtitle: "Making caregiving a shared responsibility",
      badge: "iOS App · Apple Developer Academy",
      summary: "A task delegation iOS app that helps untrained family caregivers coordinate care without burning out or carrying the entire emotional load alone.",
      coverImage: "assets/images/17-case-studies-but-i-tried-to-ma-image.png",
      tagline: "From chaotic WhatsApp group chats to asynchronous micro-task delegation.",
      
      snapshot: {
        role: "Lead Product Designer (Research synthesis, user flows, UI design, iOS HIG compliance)",
        team: "6 (1 Lead Designer, 1 Support Designer, 4 iOS Engineers)",
        timeline: "6 Weeks (May – June 2026)",
        platform: "iOS (Tested on TestFlight & exhibited)",
        tools: "Figma, Sketch, Swift/SwiftUI, Apple Human Interface Guidelines"
      },

      problem: {
        hook: "Imagine suddenly becoming responsible for caring for someone you love.",
        description: "You're learning medication schedules, managing daily doctor routines, answering endless questions from relatives, and watching someone close to you become increasingly unwell. It's overwhelming, especially when you've never been a caregiver before.",
        initialAssumption: "Our initial team assumption was that untrained caregivers were struggling because they lacked medical skills; we thought an educational tutorial app would help them feel prepared.",
        pivotQuote: "Speaking directly with real caregivers completely dismantled that assumption. They didn't need another instruction manual; they were drowning in coordination."
      },

      research: {
        methodology: "Semi-structured qualitative interviews with two distinct groups to compare systematic vs. informal caregiving routines.",
        participants: [
          {
            group: "Professional Caregiver",
            name: "Caca (Hospital caregiver in Japan)",
            insight: "Employed systematic schedule boards and handover logs. Her primary friction was language barriers—not care routines. Structure and emotional boundaries kept her from burning out."
          },
          {
            group: "Untrained Family Caregivers",
            name: "Rena, Sekar, and Putri (Family caregivers)",
            insight: "Felt isolated, guilty asking for help, and overwhelmed by being the single information bottleneck for the entire family."
          }
        ],
        emotionalPains: [
          "Anticipatory guilt: constantly feeling like they aren't doing enough.",
          "Bottleneck syndrome: becoming the only person who knows medication dosages, doctors' notes, and schedules.",
          "The delegation dilemma: asking family for help felt like a chore in itself because explaining what, how, and when took more effort than doing it alone."
        ],
        coreInsight: "What breaks family caregivers isn't the physical care—it is carrying the invisible emotional weight alone. JagaKin needed to transform the primary caregiver into a supported 'project manager' of family care."
      },

      keyDecisions: [
        {
          decision: "Initial Only vs. Full Name & Avatar for Task Ownership",
          why: "Early wireframes showed task assignees as single-letter avatars ('A' for Ashley). During user testing, caregivers found this ambiguous and cold. We redesigned it to display prominent avatars with full names, reducing confusion and building positive accountability.",
          beforeImage: "assets/images/20-case-studies-but-i-tried-to-ma-image.png",
          afterImage: "assets/images/21-case-studies-but-i-tried-to-ma-image.png",
          beforeLabel: "Early Prototype: Initials only (ambiguous)",
          afterLabel: "Final Iteration: Full names and profile photos"
        },
        {
          decision: "Segmented Sheet vs. Native iOS Daily Timeline",
          why: "An early layout tried to cram task assignment into complex segmented sheets. Feedback from Apple mentors and HIG reviewers prompted a shift to native iOS timeline cards and familiar sheet gestures, ensuring stressed caregivers don't have to learn a complex new mental model.",
          beforeLabel: "Discarded: Multi-step nested sheets",
          afterLabel: "Adopted: Native iOS timeline cards with swipe actions"
        },
        {
          decision: "Pivoting from 'How to Care' to 'How to Share'",
          why: "We killed our initial educational feature set. Training videos and symptom guides already exist from hospitals; what families lacked was a shared operating rhythm to distribute daily chores asynchronously."
        }
      ],

      finalDesign: {
        headline: "A calm, native iOS experience built for micro-delegation",
        features: [
          {
            title: "Shared Daily Timeline & Task Board",
            desc: "Visualizes the patient's day in chronological blocks. Family members claim open slots (e.g., '10 AM Physio walk') in one tap.",
            image: "assets/images/26-case-studies-but-i-tried-to-ma-image.png"
          },
          {
            title: "Clear Task Ownership & Instructions",
            desc: "Primary caregivers assign recurring tasks with attached guidelines, removing the friction of repetitive WhatsApp explanations.",
            image: "assets/images/27-case-studies-but-i-tried-to-ma-image.png"
          },
          {
            title: "Repeatable Schedules & Care Logs",
            desc: "Recurring medication and meal schedules that keep history accessible so everyone knows when pills were administered.",
            image: "assets/images/28-case-studies-but-i-tried-to-ma-image.png"
          },
          {
            title: "Medical Hub & Emergency Reference",
            desc: "All doctor contacts, allergy notes, and insurance details stored in one structured place accessible to all approved family members.",
            image: "assets/images/30-case-studies-but-i-tried-to-ma-image.png"
          }
        ]
      },

      results: {
        testing: "Tested on TestFlight with cohort peers and real family caregivers at the Apple Developer Academy Exhibition.",
        findings: "Visitors and participants immediately grasped the timeline metaphor with zero onboarding explanation. One research participant noted: 'Seeing who is doing what removes the awkwardness of asking.'",
        metricsToTrack: "If shipped to production: (1) % of tasks delegated to secondary caregivers, (2) caregiver-reported stress levels over 30 days, (3) retention of weekly family coordination routines.",
        reflection: "Coming from culinary and insurance, I was used to putting customers first. JagaKin taught me how to apply that empathy systematically: listening to research, ruthlessly killing my own initial assumptions, and designing with developer constraints."
      },

      collaboration: {
        title: "Working with iOS Developers",
        notes: "As lead designer alongside 4 iOS engineers, I translated design components into Swift-friendly modular tokens and native iOS HIG components (SF Symbols, native sheets, standard navigation controllers). When engineering hit constraints on custom timeline rendering, we collaboratively adapted standard UICollectionViews to ship a responsive build on TestFlight on time."
      }
    },

    {
      id: "thump",
      title: "Thump",
      subtitle: "A pillow to punch when things get a little too much",
      badge: "iOS & watchOS + ESP32 IoT · Apple Developer Academy",
      summary: "A smart pillow and Apple Watch companion for sedentary workers that notices physical tension and provides a safe, physical release—without making unverified medical diagnoses.",
      coverImage: "assets/images/03-case-studies-2-but-i-tried-to--db3e04eb-6ab1-4e19-81f4-add2da98aae6.png",
      hardwareImage: "assets/images/05-case-studies-2-but-i-tried-to--img-4774.jpg",
      tagline: "Notice, not diagnose: transforming sedentary tension into physical release.",
      
      snapshot: {
        role: "Lead Product Designer (Hardware UX, microcopy, watchOS & iOS interface design)",
        team: "5 (Cross-functional iOS & IoT team)",
        timeline: "Tech & Framework Challenge (July 2026)",
        platform: "iPhone, Apple Watch, ESP32 Custom Hardware",
        tools: "HealthKit, Core Bluetooth, SF Pro / SF Pro Rounded, Figma"
      },

      problem: {
        hook: "Most wellness apps push slow breathing and meditation. Sometimes, you just need to punch something.",
        description: "During intense coding and design sprints, stress builds up physically. When tension strikes while sitting at your desk, calm breathing prompts can feel frustratingly passive.",
        initialAssumption: "We initially aimed to use Heart Rate Variability (HRV) to 'diagnose stress' and sound an alert.",
        pivotQuote: "We learned heart rate alone cannot diagnose clinical stress—walking up stairs or drinking coffee spikes your pulse. Telling a user they are 'stressed' can trigger anxiety. We shifted to: Notice, don't diagnose."
      },

      research: {
        methodology: "Framework feasibility testing with HealthKit, desk research on physiological indicators, and rapid sensory prototyping with ESP32 sensor hardware.",
        participants: [
          {
            group: "Sedentary Knowledge Workers",
            name: "Academy learners & developers",
            insight: "Reported that passive meditation apps felt condescending when in high-pressure crunch mode. A physical tactile release provided instant catharsis."
          }
        ],
        emotionalPains: [
          "Physical restlessness accumulated during multi-hour sedentary computer work.",
          "Frustration with preachy wellness notifications.",
          "Anxiety provoked by medicalized alert copy ('High Stress Detected!')."
        ],
        coreInsight: "Respect the boundary of medical claims. The software can only observe data (stationary elevated pulse) and offer a physical outlet (the punchable toast pillow)."
      },

      keyDecisions: [
        {
          decision: "Strict Microcopy: 'Possible Tension' vs. 'Stress Diagnosis'",
          why: "We audited all interface copy to avoid diagnostic medical claims. The app uses 'Possible tension episode' and 'Resting recovery' instead of 'High Stress'. This keeps the app ethical, calming, and medically responsible.",
          beforeLabel: "Discarded: 'Warning: High Stress Spike Detected'",
          afterLabel: "Adopted: 'Noticing higher tension while seated'"
        },
        {
          decision: "Simplifying the Tracking Screen & Metric Overload",
          why: "Our first summary graph was cluttered with raw ECG-like dots and complex axes that confused users. We replaced it with a bold, legible session counter: punch count and heart rate recovery time.",
          beforeImage: "assets/images/08-case-studies-2-but-i-tried-to--image.png",
          afterImage: "assets/images/03-case-studies-2-but-i-tried-to--db3e04eb-6ab1-4e19-81f4-add2da98aae6.png",
          beforeLabel: "Early Graph: Too cluttered with clinical data points",
          afterLabel: "Final Design: Clean punch counter & recovery timer"
        },
        {
          decision: "Visual Palette: Deep Obsidian + Calming Purple",
          why: "To contrast against sterile hospital blues and alarming danger reds, we designed a dark obsidian UI with a cool electric purple accent and SF Pro Rounded typography for numbers."
        }
      ],

      finalDesign: {
        headline: "A multi-device ecosystem connecting Apple Watch, iPhone, and Hardware",
        features: [
          {
            title: "Apple Watch Heart Rate Monitor",
            desc: "Passively tracks pulse while seated. When elevated, prompts a gentle, low-pressure haptic tap.",
            image: "assets/images/04-case-studies-2-but-i-tried-to--image.png"
          },
          {
            title: "Punch Session & Sensor Tracking",
            desc: "The ESP32-embedded toast plush measures punch impacts and displays punch count in real time.",
            image: "assets/images/05-case-studies-2-but-i-tried-to--img-4774.jpg"
          },
          {
            title: "Heart State Indicators",
            desc: "Dynamic heart states communicate system status: pulsing (listening), orange (possible tension), slashed (hardware disconnected).",
            image: "assets/images/35-case-studies-2-but-i-tried-to--image.png"
          },
          {
            title: "Session Details & Recovery Metrics",
            desc: "Shows time-to-recovery: how quickly the user's pulse returned to baseline after letting tension out.",
            image: "assets/images/38-case-studies-2-but-i-tried-to--image.png"
          }
        ]
      },

      results: {
        testing: "Live demonstration at Apple Developer Academy Tech & Framework Challenge.",
        findings: "Peers loved the tactile feedback of punching the physical toast plush. The combination of humor, physical release, and non-judgmental tracking proved compelling.",
        metricsToTrack: "Session completion rate; time to heart-rate recovery; voluntary daily usage frequency.",
        reflection: "Thump taught me the profound responsibility of health-adjacent UX. Designers must understand what hardware and APIs actually measure rather than fabricating false certainty."
      },

      collaboration: {
        title: "Hardware & IoT Integration",
        notes: "Worked hand-in-hand with hardware and Swift developers to design connection states (pairing, connected, lost connection, low battery). Handled edge cases where Bluetooth dropped mid-punch."
      }
    },

    {
      id: "tokekmon",
      title: "Tokekmon",
      subtitle: "Three beginners. One gecko idea. Three weeks.",
      badge: "Game Design & UI · Game Seed Indonesia Jam",
      summary: "A 2D top-down cozy gecko breeding and shop-management simulation shipped from scratch in 3 weeks for Game Seed Indonesia.",
      coverImage: "assets/images/09-case-studies-3-but-i-tried-to--image.png",
      tagline: "Turning a quirky gecko idea into a playable, cozy management loop.",
      playableUrl: "https://mayunngrh.itch.io/tokekmon",
      
      snapshot: {
        role: "Game & UI Designer (Core loop design, breeding systems, UI wireframes, asset sourcing)",
        team: "3 (Mayun: Programmer, Jessi: Artist, Valen: Designer)",
        timeline: "3 Weeks (Game Jam)",
        platform: "Web Browser (Playable on itch.io)",
        tools: "Notion GDD, Discord, Patrick Hand Typography, Vector UI Assets"
      },

      problem: {
        hook: "How do you turn a wacky meme idea into a warm, replayable simulation game in 21 days?",
        description: "The Game Seed Indonesia competition announced themes: 'Inner Childhood Dreams; So Absurd, It's Cool; Meme Driven'. We had 3 beginners, zero prior shipped games, and 3 weeks.",
        initialAssumption: "We started with ambitious ideas about gecko battle leagues and expansive town exploration.",
        pivotQuote: "We quickly realized combat would require complex AI and animation budgets we couldn't sustain. We pivoted to a cozy breeding and shopkeeper loop."
      },

      research: {
        methodology: "Game design document (GDD) modeling, rapid core loop mapping, and competitor deconstructions of cozy games (Slime Rancher, Moonlighter).",
        participants: [
          {
            group: "Game Jam Judges & Casual Players",
            name: "Game Seed Indonesia Community",
            insight: "Players wanted relaxing progression and discovery of rare gecko varieties rather than stressful time-attack challenges."
          }
        ],
        emotionalPains: [
          "Complex inventory management causing mental fatigue.",
          "Overscoped indie game ideas leading to unplayable crunch submissions."
        ],
        coreInsight: "Scope down ruthlessly to one satisfying loop: Breed → Discover traits → Sell to quirky customers → Upgrade shop."
      },

      keyDecisions: [
        {
          decision: "Cutting Combat & Town Quests to Protect the Core Loop",
          why: "When week 2 began, art and programming were falling behind schedule. As game designer, I made the call to cut external town exploration and battle systems, focusing 100% of effort on polishing the bedroom interior, gecko breeding, and shop negotiation.",
          beforeLabel: "Discarded: Multi-zone RPG world with battles",
          afterLabel: "Shipped: Tightly tuned 2D room simulation"
        },
        {
          decision: "Epigenetics-Inspired Adventure Traits",
          why: "Instead of random stat rolls, dispatching geckos on themed adventures (e.g., baseball fields) yielded environmental traits, rewarding deliberate player experimentation.",
          beforeImage: "assets/images/12-case-studies-3-but-i-tried-to--image.png",
          afterImage: "assets/images/13-case-studies-3-but-i-tried-to--image.png",
          beforeLabel: "Core Gameplay Loop Mapping",
          afterLabel: "Shop & Negotiation Interface"
        }
      ],

      finalDesign: {
        headline: "A fully playable cozy web sim shipped on itch.io",
        features: [
          {
            title: "Core Breeding & Trait Evolution",
            desc: "Combine parent geckos to discover uncommon, rare, and legendary color variations.",
            image: "assets/images/13-case-studies-3-but-i-tried-to--image.png"
          },
          {
            title: "Dispatch Adventures",
            desc: "Send geckos out into the wild to return with items and environmental mutations.",
            image: "assets/images/14-case-studies-3-but-i-tried-to--image.png"
          },
          {
            title: "Hand-Crafted Room & Visual Direction",
            desc: "Wireframes and reference boards created to guide our 2D pixel artist.",
            image: "assets/images/15-case-studies-3-but-i-tried-to--image.png"
          }
        ]
      },

      results: {
        testing: "Shipped publicly to itch.io with keyboard support (arrow keys + E interact).",
        findings: "Players loved the absurdity of gecko breeding paired with calm lo-fi mechanics.",
        metricsToTrack: "Play session duration; % of gecko color variants unlocked; itch.io rating.",
        reflection: "Tokekmon proved my ability to define scope, manage cross-functional team communication in Notion/Discord, and deliver a shipping product under tight deadlines."
      },

      collaboration: {
        title: "Facilitating Cross-Disciplinary Alignment",
        notes: "Served as the team's connective tissue between our programmer (Mayun) and artist (Jessi). Maintained the single source of truth in Notion, authored UI wireframes, and ensured everyone felt heard during crunch sprints."
      }
    }
  ],

  play: [
    {
      title: "TrashOps — Figma Make-a-thon Bali (Top 3 Winner)",
      subtitle: "Designing with AI in southern Bali",
      date: "August 2026",
      desc: "Built a gamified trash-hunting mobile app in 2 hours using AI prototyping tools at Mata Berawa, southern Bali. Voted Top 3 among competing teams.",
      image: "assets/images/24-play-and-other-stuff-image.png",
      badge: "Competition · Top 3"
    },
    {
      title: "Friends of Figma Bali: Config Watch Party",
      subtitle: "Community & craft",
      date: "2026",
      desc: "Connecting with the local Indonesian design community in Bali to study latest Figma design system patterns, variables, and prototyping features.",
      image: "assets/images/22-play-and-other-stuff-image.png",
      badge: "Community"
    },
    {
      title: "Botanical Blush & Shibori Textile Dyeing",
      subtitle: "Hands-on craft & material texture",
      date: "2026",
      desc: "Textile dyeing workshop with young teak leaves and shibori techniques hosted with BBIFK (Ministry of Industry). Exploring physical color and organic patterns.",
      image: "assets/images/25-play-and-other-stuff-img-5820-2.jpg",
      badge: "Craft"
    }
  ],

  about: {
    title: "From Culinary & Insurance to Product Design",
    storyParagraphs: [
      "Before diving into product design, I studied culinary management and worked in corporate insurance broking. Both fields taught me the same fundamental truth: real quality is measured by how the person on the other end feels.",
      "In commercial kitchens, timing, clarity, and empathy under extreme pressure are everything. In insurance, you learn that users seeking help are often stressed and disoriented by complicated language. You have to translate chaos into calm.",
      "When I joined the Apple Developer Academy Indonesia in Bali, everything clicked. Designing iOS apps wasn't just about moving pixels in Figma—it was about understanding the human context, asking the hard questions, and building software alongside developers that genuinely lifts someone's load.",
      "Today, I bring that same disciplined, customer-first mindset to digital product design: comfortable with messy ambiguity, quick to learn Swift and technical systems, and dedicated to shipping work that matters."
    ],
    strengths: [
      {
        title: "Asking the Right Questions",
        desc: "I don't accept assumptions blindly. If research shows our initial idea is wrong (like JagaKin's education pivot), I advocate for killing the wrong feature early."
      },
      {
        title: "Developer & Technical Fluency",
        desc: "Having built in Swift and SwiftUI at the Apple Developer Academy, I design components that respect engineering constraints and native platform standards."
      },
      {
        title: "Translating Chaos into Alignment",
        desc: "Whether facilitating Crazy 8s brainstorming or maintaining shared documentation in Notion, I help diverse teams reach consensus and ship on schedule."
      }
    ],
    currentlyLearning: [
      "Advanced iOS prototyping & interactive micro-interactions",
      "SwiftUI component architecture & design token synchronization",
      "AI-assisted design workflows & rapid user testing"
    ]
  }
};
