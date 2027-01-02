/**
 * The blog (/blog): personal, first-person posts by people on the team about how we work and what we try.
 * Guides (lib/guides.ts) are the reference library; the blog is the opposite: one person's view, in their
 * own words, no tools or calculators in the middle of the text.
 *
 * English lives here, Ukrainian in lib/uk/blog.ts (same slugs, same order). Each post renders with the
 * Article layout with a real photo as its cover (an <img> search engines and share cards pick up),
 * and optional comments from the team. Only inside the article: never as the background of a card or banner.
 *
 * Drafts: `{ todo }` blocks and comments with `draft: true` are placeholders for the author. They show
 * on previews with a yellow "Draft" mark and are left out in production (lib/drafts.ts), so nothing made
 * up is ever presented on the live site as a real fact or a real quote.
 */
import type { Block, Guide } from "@/lib/guides";
import type { MediaSlot } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { contentOf } from "@/lib/l10n";
import { SHOW_DRAFTS } from "@/lib/drafts";
import { UK_POSTS } from "@/lib/uk/blog";

/** A comment from someone on the team under a post. */
export type TeamComment = {
  /** the person's English name, as in TEAM.members (lib/content.ts) */
  person: string;
  text: string;
  /** TODO placeholder words, not what the person said: shown on previews only, never in production */
  draft?: boolean;
};

export type BlogPost = Omit<Guide, "related" | "areas"> & {
  /** the author's English name, as in TEAM.members */
  person: string;
  /** paragraphs between the cover and the first heading */
  intro: Block[];
  comments?: TeamComment[];
  /** "Key takeaways" at the top: the short answer for skimmers and AI search, like the guides */
  takeaways?: string[];
  /** slugs of guides to link at the end */
  related: string[];
};

export const POSTS: BlogPost[] = [
  {
    slug: "four-day-week-wednesday-off",
    person: "Edward Korytskyi",
    title: "Why we work four days a week, with Wednesday off",
    metaTitle: "Why Elegix works a four-day week with Wednesday off",
    description: "Elegix founder Edward Korytskyi on why the team has worked four days a week from day one, why the day off is Wednesday and not Friday, and what it changed: less burnout, more done in life and in careers.",
    label: "Blog",
    lede: "Not Friday, Wednesday. And no, it's not because we're lazy.",
    published: "2026-11-25",
    updated: "2026-11-25",
    minutes: 5,
    // TODO(Edward): swap for a real photo of the team or of your own Wednesday (ideally 2400×1600), see the PR.
    media: { src: "/images/area-health.jpg", alt: "A man running on a track at sunrise", brief: "Blog cover · a real midweek morning", ratio: "3 / 2", position: "50% 60%" } satisfies MediaSlot,
    takeaways: [
      "The Elegix team has worked four days a week from day one. It's a founding rule, not a perk or an experiment.",
      "The day off is Wednesday, not Friday: it splits the week into two short halves instead of making one long weekend.",
      "What we see: less burnout, more done in personal life, and less busywork, because four days show what's unnecessary.",
      "To try it, start with one month, pick the day on purpose and agree in advance what happens with urgent things.",
    ],
    intro: [
      { p: "At Elegix we work four days a week. Our day off isn't Friday, like most people expect, but Wednesday. Whenever I tell someone this, they ask twice: first about the four days, then about Wednesday. So I decided to write it all down once, honestly and in detail." },
    ],
    sections: [
      {
        h2: "I believed in hours for a long time",
        blocks: [
          { p: "For a few years I worked 16, sometimes 20 hours a day. I was sure that more hours meant more results. Once I didn't sleep for 5 days straight because of a deadline, and at 20 I weighed 48 kilograms, about 106 pounds. I wrote about it in detail in [my story](/about/stories/why-i-built-elegix)." },
          { img: { src: "/images/blog/fourday-late-night.jpg", alt: "A laptop and a desk lamp on a desk late at night, city lights outside the window", ratio: "3 / 2" } },
          { p: "That's when I understood something simple that I still remind myself of: hours and results are not the same thing. Past a certain point, every extra hour takes more than it gives." },
          { p: "So when I started building the team, I knew exactly what I didn't want: for people to repeat my path. The four-day week became a rule from the very first day. I set it myself when I created the company, before anyone joined." },
        ],
      },
      {
        h2: "You can't build a product about balance without balance",
        blocks: [
          { p: "Elegix helps you see the 6 areas of your life: health, relationships, spirituality, leisure, growth, and finance and career. Work is only one of the six. So why should it take five, six, sometimes seven days a week?" },
          { p: "It would feel dishonest to tell people \"don't forget the other areas\" while we ourselves lived from deadline to deadline. So the four-day week isn't a perk for us, and it isn't an experiment for LinkedIn. It's part of what we make." },
          { p: "In Valencian, Elegix means \"choose\". Four working days is probably the most honest choice we've made as a team." },
        ],
      },
      {
        h2: "Why Wednesday",
        blocks: [
          { p: "A four-day week usually means long weekends: Friday, Saturday, Sunday. So the first question I get is why not Friday." },
          { img: { src: "/images/blog/fourday-empty-gym.jpg", alt: "An empty gym with a barbell on a rack in morning light", ratio: "3 / 2" } },
          { p: "But Friday makes the weekend longer, not the week lighter. Four working days in a row are still a marathon, just a shorter one." },
          { p: "Wednesday cuts the week in half. Two days of work, a day for yourself, two more days of work. There's no \"just make it to Friday\". In the middle of the week there's a day to sleep in, go to the gym while it's empty, take care of the personal things you have no energy for on Saturday, or simply do nothing." },
          { p: "And on Thursday you come back to work not tired after four days, but rested after one. The two days left before the weekend don't look scary at all." },
          { p: "We're not dogmatic about it. There was a time when Wednesday didn't suit one person, and they could move their day off to Friday. But today the whole team really does take Wednesday, simply because it's easier." },
        ],
      },
      {
        h2: "What it gives us",
        blocks: [
          { p: "I won't make up percentages. We're a small team and we haven't run any studies on ourselves. I'll tell you what I see." },
          { p: "**People burn out less.** Nobody reaches the end of the week running on fumes. Wednesday works like a fuse: even a hard week doesn't get the chance to pile up." },
          { p: "**More gets done in personal life.** Everyone on the team now has a day that belongs only to them. And that day started to pay off, in health, in learning, in relationships." },
          { p: "For me, Wednesday is a day for myself. I try not to work at all and to rest from everything: no phone, no laptop, nothing. It's the one day in the week when nobody, me included, expects anything from me." },
          { p: "**And more gets done in our careers.** This surprised me most. With four days, everything unnecessary shows right away: meetings \"just in case\", small tasks nobody needs. What's left is what actually moves the product and each of us forward." },
          { p: "I also started noticing that people work better when they have more drive. And with that drive came more creative ideas. Rested people don't just do the work, they suggest how to do it differently." },
          { p: "But the team will say it better than I can. Their words are below, in “What the team says”." },
        ],
      },
      {
        h2: "What's harder than it looks",
        blocks: [
          { p: "A four-day week isn't magic. Giving people a day off isn't enough, you also have to learn to use it. The first Wednesdays easily turn into \"I'll just check my email\", and then into one more workday from the sofa." },
          { p: "We agreed that Wednesday isn't for work. Not \"if possible\". It's just not for work." },
          { p: "People usually ask two things next. **What if a deadline is on fire on a Wednesday?** We don't have deadlines on Wednesdays, because it's a day off. We plan around it, the same way nobody plans a deadline for Sunday. **Did pay go down?** There was no switch: we've worked four days from the start, so there was nothing to cut." },
        ],
      },
      {
        h2: "If you want to try it",
        blocks: [
          { p: "I don't think a four-day week suits every team. But if you're thinking about it, here's what I'd suggest." },
          { img: { src: "/images/blog/fourday-calendar.jpg", alt: "A hand-drawn monthly calendar in a notebook next to a marker", ratio: "3 / 2" } },
          { list: [
            "**Try it for a month, not forever.** It's easier to agree on, and easier to look honestly at what happened.",
            "**Choose the day, not just \"less work\".** Think about what's better for your week: a long weekend or a pause in the middle.",
            "**Decide in advance what to do with urgent things.** Then the day off won't get eaten \"just for an hour\".",
            "**Think about what the day is for.** If you don't choose, it quietly turns into errands. We have a separate [guide on the extra day](/guides/four-day-work-week-extra-day) about this.",
          ] },
          { p: "To me, balance isn't about waiting for the weekend. It's about every week having room for life. For us, that room is called Wednesday." },
        ],
      },
    ],
    // approved by each person on 2026-11-25
    comments: [
      { person: "Alina Krupa", text: "Wednesday became my day for myself. I finally stopped putting my life off until \"after the launch\", and honestly, I started working better, not worse." },
      { person: "Maksym Zhuravskyi", text: "For me the biggest difference is in my head: in two days you don't get tired enough for everything to fall apart on Thursday. I like the code I write after Wednesday more." },
      { person: "Yevhenii Bohomol", text: "My Wednesdays are for learning and sport. I don't feel like I'm \"serving out the week\", and it shows at work." },
    ],
    related: ["four-day-work-week-extra-day", "signs-of-burnout", "work-life-balance"],
    cta: {
      title: "See which area is slipping, *before* burnout",
      text: "Elegix links your goals, habits and tasks to 6 areas of life and shows every week what gets your time and what you keep putting off. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
  {
    slug: "how-i-recovered-from-burnout",
    person: "Edward Korytskyi",
    title: "How I recovered from burnout at 20, and what I'd do first today",
    metaTitle: "How to recover from burnout: what actually helped me",
    description: "Elegix founder Edward Korytskyi on recovering from burnout at 20: sleep and food first, fewer projects, sport, no social media, and a plan to start with.",
    label: "Blog",
    lede: "Not a vacation and not a new morning routine. Three boring decisions that I still make every week.",
    published: "2026-11-30",
    updated: "2026-11-30",
    minutes: 7,
    media: { src: "/images/founder.jpg", alt: "Edward Korytskyi, founder of Elegix, smiling in a white T-shirt in front of tropical greenery", brief: "Blog cover · Edward today", ratio: "3 / 2", position: "50% 30%" } satisfies MediaSlot,
    takeaways: [
      "Recovery started with the body: regular sleep and meals for two weeks, before changing anything else.",
      "Fewer projects helped more than better time management. The problem was too many things, not how the hours were used.",
      "Rest that restores means switching off from work. Scrolling felt like rest but left me just as tired.",
      "There's no fixed timeline. See a doctor if the signs last more than a few weeks or rest no longer helps.",
    ],
    intro: [
      { p: "At 20 I weighed 48 kilograms, about 106 pounds, and after weeks of 20-hour workdays I couldn't get down anything but soup broth. When I tell this story, the next question is almost always the same: how did you get out of it?" },
      { p: "Here's an honest answer. I'm not a doctor, and this isn't medical advice. It's what helped me, what didn't, and what I'd do first if I burned out again." },
    ],
    sections: [
      {
        h2: "For a long time I didn't call it burnout",
        blocks: [
          { p: "I called it working hard. I was sure that more hours meant more money, so 16 and sometimes 20 hours a day looked normal to me. Once, because of a deadline, I didn't sleep for 5 days straight. By the fifth day neither coffee nor cola helped, only a heavy weakness was left, and then I slept for 2 days." },
          { img: { src: "/images/blog/burnout-head-on-desk.jpg", alt: "A man resting his head on a desk in a dark room at night", ratio: "3 / 2" } },
          { p: "Another time I went so long without eating that I stopped wanting to. And one day I looked in the mirror and saw a very thin and very weak person. I wrote about all of it in [my story](/about/stories/why-i-built-elegix)." },
          { p: "Looking back, it fit the textbook picture. The World Health Organization describes burnout as the result of chronic work stress that hasn't been managed, with three parts: exhaustion, mental distance from your work, and a feeling that you're getting less done ([WHO, ICD-11](https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases)). I had all three and explained each one away. If you're not sure what's happening to you, start with the [12 signs of burnout](/guides/signs-of-burnout)." },
        ],
      },
      {
        h2: "First the body, then everything else",
        blocks: [
          { p: "The first thing I understood: you can't think your way out of burnout while your body is running on empty. No plan works on 3 hours of sleep and one meal a day." },
          { img: { src: "/images/blog/burnout-pull-up.jpg", alt: "A man doing pull-ups on an outdoor bar", ratio: "3 / 2" } },
          { p: "So the start was very simple: sleep at night and eat at normal times. It sounds too basic to count as advice, but that's exactly what I had dropped first. The CDC recommends at least 7 hours of sleep a night for adults, and about a third of American adults don't get that ([CDC](https://archive.cdc.gov/www_cdc_gov/media/releases/2016/p0215-enough-sleep.html))." },
          { p: "Then came training. I started at home, moved to calisthenics, then to the gym. In a year I went from 48 to 65 kilograms, about 143 pounds. Now I do 10 pull-ups with 25 kilograms of added weight, and I hold a handstand, even though it didn't work for months." },
          { p: "You don't need to start with the gym. The WHO recommends 150 to 300 minutes of moderate activity a week for adults ([WHO](https://www.who.int/news-room/fact-sheets/detail/physical-activity)), which is about 20 to 40 minutes a day. When you're exhausted, a walk counts. The point isn't the workout, it's showing yourself every day that you're also a project worth time." },
        ],
      },
      {
        h2: "Fewer projects, not better time management",
        blocks: [
          { p: "My first instinct was to plan better: tighter schedules, more apps, a smarter to-do list. It didn't help, because the problem wasn't how I used my hours. There were simply too many things in them." },
          { quote: { text: "In general, we are really good at adding, but we are bad at subtracting.", by: "Christina Maslach", role: "psychologist at UC Berkeley, creator of the Maslach Burnout Inventory", source: "Greater Good Magazine (2023)", url: "https://greatergood.berkeley.edu/article/item/where_to_start_if_you_feel_burned_out_at_work" } },
          { p: "What helped was the opposite: **I stopped taking projects I didn't need.** If time is already short, there's no point giving it to things that are someone else's or just unnecessary. The first push came from the book Essentialism by Greg McKeown." },
          { p: "Research points the same way. In a Gallup survey of nearly 7,500 employees, the factors most linked to burnout were about the job itself: unfair treatment, an unmanageable workload, unclear expectations, little support from a manager and unreasonable time pressure ([Gallup](https://www.gallup.com/workplace/237059/employee-burnout-part-main-causes.aspx)). A better morning routine doesn't fix any of these. Removing work does." },
        ],
      },
      {
        h2: "Rest that actually rests",
        blocks: [
          { p: "The third thing I did was **delete social media.** I noticed that I was hooked on scrolling and that it was eating the little free time I had. Lying on the sofa with a phone felt like rest, but I got up just as tired." },
          { img: { src: "/images/blog/burnout-forest-walk.jpg", alt: "A person walking alone on a forest path in sunlight", ratio: "3 / 2" } },
          { p: "Later I found an explanation. Work psychologists describe four “recovery experiences” that actually restore you: mentally switching off from work, relaxing, doing something challenging outside work, and having control over your free time ([Sonnentag and Fritz, 2007](https://kops.uni-konstanz.de/entities/publication/901f4299-e3f5-46af-99cb-a27bdd4bca71)). Endless scrolling gives you almost none of them. There's more on this in the guide on [how to rest properly](/guides/leisure)." },
          { p: "Today the main rule for me is our Wednesday. The team works [four days a week with Wednesday off](/blog/four-day-week-wednesday-off), and on that day I try not to work at all: no phone, no laptop. It's the one day a week when nobody, me included, expects anything from me." },
        ],
      },
      {
        h2: "What didn't help",
        blocks: [
          { list: [
            "**Pushing through.** Five days without sleep didn't get the project done faster. By the end I couldn't function at all and lost 2 more days to sleep.",
            "**Coffee and energy drinks.** They hide the tiredness for a few hours, and then you pay it back with interest.",
            "**Rest as a reward.** “I'll rest after the deadline” never works, because there's always another deadline. Rest has to be in the plan, not after it.",
            "**Fixing only work.** Burnout shows at work, but in my case the cause was that every other area of my life, from health to friends, had been empty for years.",
          ] },
        ],
      },
      {
        h2: "How long it takes",
        blocks: [
          { p: "I won't promise a timeline. For me, the body came back in about a year, from 48 to 65 kilograms. The head was faster than I expected. I didn't see a doctor. Work started to feel like something normal again literally a week after I sat down and did a full review of myself and my life." },
          { p: "That's my case, not a rule. There's no fixed number for everyone. Early burnout can ease in a few weeks once the pressure drops and sleep comes back. Long burnout can take months, and it usually goes better with a professional. See a doctor if the signs have lasted more than a few weeks, if rest no longer helps, or if they affect your health. A doctor can also rule out physical causes, such as thyroid problems or anaemia, that can look very similar." },
        ],
      },
      {
        h2: "If you're burned out right now",
        blocks: [
          { p: "If I burned out again tomorrow, this is the order I'd go in." },
          { steps: [
            { title: "Name it", text: "Check the [signs of burnout](/guides/signs-of-burnout) or take the short [burnout self-check](/tools/burnout-test). It's easier to treat something you've named." },
            { title: "Sleep and food first", text: "For two weeks, change nothing else. Go to bed at the same time and eat at normal times. Everything else works better on top of this." },
            { title: "Drop one thing", text: "One project, one commitment, one meeting a week. Not \"manage it better\": remove it." },
            { title: "Move a little every day", text: "A 20-minute walk counts. Don't build a perfect program, build a habit you won't skip." },
            { title: "Protect time without a screen", text: "One evening or one day a week with no work and no phone. Put it in the calendar like a meeting." },
            { title: "Look at the whole picture", text: "Score all 6 areas of your life on the [Wheel of Life](/guides/wheel-of-life). Burnout at work usually starts with the areas you stopped noticing." },
          ] },
          { p: "I don't think burnout is a sign of weakness. More often it's a sign that you've been strong for too long in only one area of life. That's why I'm building Elegix: an app that shows which area is slipping before you get to your own 48 kilograms." },
        ],
      },
    ],
    faq: [
      { q: "What is the first step to recover from burnout?", a: "Bring back sleep and regular meals, and take one thing off your plate. Rest works much better once the body has something to work with and the load is smaller. If the signs have lasted more than a few weeks, also see a doctor." },
      { q: "How long does it take to recover from burnout?", a: "There's no fixed timeline. Early burnout can ease in a few weeks once the pressure drops. Long burnout can take months and usually goes better with professional support." },
      { q: "Can you recover from burnout without quitting your job?", a: "Often, yes, if something about the load changes: fewer projects, clearer expectations, real time off. If nothing about the job can change, rest alone usually doesn't hold, and it's worth thinking about the job itself." },
    ],
    related: ["signs-of-burnout", "work-life-balance", "wheel-of-life"],
    cta: {
      title: "See which area is slipping, *before* burnout",
      text: "Elegix links your goals, habits and tasks to 6 areas of life and shows every week what gets your time and what you keep putting off. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
  {
    slug: "digital-security-peace-of-mind",
    person: "Edward Korytskyi",
    title: "Peace of mind is a skill: how digital security affects stress and sleep",
    metaTitle: "How digital security affects stress and sleep",
    description: "Elegix founder Edward Korytskyi on the quiet worry a phone creates, why more security rules don't make you calmer, and the few settings you make once so you can stop thinking about it.",
    label: "Blog",
    lede: "Not paranoia and not ten new apps. A few boring settings that take one worry off your mind for good.",
    published: "2026-12-07",
    updated: "2026-12-07",
    minutes: 9,
    media: { src: "/images/blog/security-cover.jpg", alt: "A woman in a white sweater reading a book on a window seat", brief: "Blog cover · a quiet hour without a screen", ratio: "3 / 2", position: "50% 50%" } satisfies MediaSlot,
    takeaways: [
      "Background worry about your phone and data is common, and when something goes wrong it costs sleep, not just money.",
      "More security rules don't make people calmer. Too many decisions lead to security fatigue.",
      "Set things up once instead: screen lock, Find My, a password manager, app-based two-factor login, backups and updates.",
      "Keep private files like document photos out of the camera roll, and treat any urgent message as a warning sign.",
    ],
    intro: [
      { p: "At Elegix we talk a lot about the 6 areas of life: health, relationships, spirituality, leisure, growth, and finance and career. There's one thing that quietly touches all six at once, and we almost never think of it as part of balance. It's the phone in your pocket." },
      { p: "I learned this the hard way. Once I left my phone somewhere, came back, and it was already gone. Then came the evening I still remember: changing every login, blocking my cards, signing out of every session I could find. The hardest part was that I didn't even know which services had my data and which didn't." },
      { p: "That's when I started keeping passwords in a password manager, outside the phone's own settings, and the private part of my gallery in a separate vault app. Today that's [Lockveil](https://www.lockveil.app/). More on it below." },
      { p: "The password manager changed one more thing: every password is now unique and long, not one I remember and repeat everywhere. That matters more than it sounds. When passwords are the same, one leak from one site opens all the others. When each is different and random, a leaked password is useless anywhere else, and guessing one becomes practically hopeless." },
      { p: "If you run a business, it's even more useful. You share access to a service from a shared vault instead of sending the password in a chat, you take it back in one click when someone leaves, and you change a password once without telling everyone the new one." },
      { p: "Your bank is on it, your messages, photos of your passport, your work. When something goes wrong with it, it's not an IT problem. It's a sleepless night, money, and weeks of sorting things out. So this post isn't about fear. It's about how to stop carrying this worry around in the background." },
    ],
    sections: [
      {
        h2: "Background worry is still worry",
        blocks: [
          { p: "Most of us don't think about security every day. But somewhere in the back of the head there's a quiet \"what if\": what if someone gets into my email, what if I lose my phone, what if that link was a scam." },
          { p: "This feeling is very common. In a 2023 Pew Research Center survey, 73% of Americans said they have little or no control over what companies do with their data, and 61% doubted that anything they do will make much difference ([Pew Research Center](https://www.pewresearch.org/internet/2023/10/18/how-americans-view-data-privacy/)). That's exactly the mix that feeds anxiety: something feels important, and you feel you can't influence it." },
          { p: "And when something does go wrong, it hits more than your wallet. Among people who contacted the Identity Theft Resource Center after their identity was misused, 87% reported anxiety or worry and 67% reported trouble sleeping ([ITRC, 2023](https://www.idtheftcenter.org/wp-content/uploads/2023/08/ITRC_2023-Consumer-Impact-Report_Final-1.pdf)). Sleep is health, and health is the first area of life that pays for everything else." },
        ],
      },
      {
        h2: "Why more rules don't make you calmer",
        blocks: [
          { p: "The obvious answer is to be more careful: longer passwords, more checks, more apps. But that's not how it works for most people." },
          { p: "Researchers at the US National Institute of Standards and Technology named it **security fatigue**: when people are asked to make too many security decisions, they get tired, pick the easiest option and start ignoring the rules altogether ([NIST](https://www.nist.gov/news-events/news/2016/10/security-fatigue-can-cause-computer-users-feel-hopeless-and-act-recklessly)). It's the same [decision fatigue](/guides/decision-fatigue) that wears us out at work, just on a phone." },
          { p: "So the way to calm isn't more vigilance. It's fewer decisions. You set things up once, properly, and then you don't have to think about them every day. That's what I mean when I say peace of mind is a skill: not a trait you have or don't, but a few things you do once." },
          { img: { src: "/images/blog/security-evening.jpg", alt: "A warm evening room with a glowing table lamp and an orange sky through the window", ratio: "3 / 2" } },
        ],
      },
      {
        h2: "What to set up once",
        blocks: [
          { p: "Here's the short list. None of it needs special knowledge, and most of it is already built into your phone." },
          { img: { src: "/images/blog/security-lock.jpg", alt: "A smartphone showing a lock icon on a desk next to a plant, earbuds and glasses", ratio: "16 / 9" } },
          { list: [
            "**A real screen lock.** A code longer than 6 digits and Face ID or a fingerprint. On iPhone, also turn on Stolen Device Protection: away from familiar places, the most sensitive settings then need Face ID, even if someone knows your code.",
            "**Find My on.** If the phone is lost, you can see where it is and lock or erase it from any browser.",
            "**A password manager.** Apple Passwords, Bitwarden or 1Password. You remember one strong password, and the rest are long, random and different everywhere. Where a site offers passkeys, use them. What shouldn't live only inside the password manager, like 2FA backup codes and recovery keys, I keep in an encrypted note in [Lockveil](https://www.lockveil.app/), away from the camera roll. If I ever lose access to one, the other still opens.",
            "**Two-factor login with an app.** For email, bank and social media, use an authenticator app like 2FAS or Ente Auth instead of SMS codes. SMS is better than nothing, but a number can be moved to someone else's SIM card.",
            "**A backup you don't have to remember.** Automatic iCloud or Google backup, so a lost phone means a new phone, not lost years. On iPhone, Advanced Data Protection encrypts most of that backup end to end, where it's available.",
            "**Automatic updates.** Most security fixes reach you this way. Turn them on and forget about them.",
            "**A vault for private files.** Photos of documents, private photos and notes shouldn't sit in the same camera roll as everything else. I use [Lockveil](https://www.lockveil.app/) for this: it encrypts them on the iPhone, needs no account, and has its own free encrypted iCloud backup. More on it below.",
          ] },
        ],
      },
      {
        h2: "The camera roll nobody thinks about",
        blocks: [
          { p: "There's one place almost everyone forgets: the gallery. Next to holiday photos it usually holds a photo of a passport \"for a form\", a screenshot of a bank card, medical results, contracts, someone's private message. It's the most personal archive in your life, and it opens with the same swipe as everything else." },
          { p: "Start with the simple part: delete what you no longer need. Then put the rest away from the main feed. On iPhone there's a built-in Hidden album that locks with Face ID. It's a good first step, but the photos stay in your main library and in iCloud Photos, just out of sight." },
          { p: "If you'd rather keep these files out of the camera roll entirely, you need a separate vault. Here's the one I use." },
        ],
      },
      {
        h2: "Why I keep the private part in Lockveil",
        blocks: [
          { p: "[Lockveil](https://www.lockveil.app/) is a private vault for iPhone: photos, videos, documents and notes in one place. What I care about most is that it closes exactly the gaps I ran into the evening I lost my phone." },
          { screens: [
            { src: "/images/blog/lockveil-unlock.webp", alt: "Lockveil sign-in screen: draw your pattern, or switch to a PIN or a password" },
            { src: "/images/blog/lockveil-library.webp", alt: "Lockveil library with photos and videos, everything locked and backed up today" },
            { src: "/images/blog/lockveil-phrase.webp", alt: "Choosing a recovery phrase in Lockveil: 12 words or your own phrase" },
          ], caption: "Lockveil: the sign-in screen, the library and the recovery phrase. Design renders from the Lockveil site." },
          { p: "**It's encrypted on the phone, before it's saved.** Not only the files, but also their names, thumbnails, folders and notes. A file is opened only in memory while you look at it. There's no account to create, no ads and no analytics, and the team runs no servers that hold your keys. So there's no extra login to remember and no extra service that has your data." },
          { p: "**Every code opens its own vault.** You choose a pattern, a PIN or a password, and can add Face ID. I keep documents behind one code and family photos behind another, and they never see each other's files. The sign-in screen looks the same with one vault or ten." },
          { p: "**The gallery cleans itself up.** You import from Photos or Files, and after the encrypted copy is saved and checked, the app offers to delete the originals from the camera roll. There's a private camera whose shots never reach the camera roll, and a scanner that turns paper into one PDF straight inside the vault." },
          { p: "**Losing the phone isn't losing the files.** Encrypted iCloud backup is free and on by default, and the data is encrypted before it's uploaded. On a new iPhone, your recovery phrase brings everything back. That's the part I was missing most back then." },
          { p: "**It locks itself.** When you leave the app it locks, right away or after a delay you choose, and it stays hidden in the app switcher and in screen recordings." },
          { p: "The free plan is free forever: up to 3 vaults, and you can always view and export your files. Pro adds unlimited photos, videos and vaults, and a few extras for tougher situations, like a decoy vault with harmless photos for when someone insists on a look, or an icon that makes the app look like a calculator. The app is iPhone only, on iOS 17 or later. It's in beta right now, and you can join the waitlist on [the Lockveil site](https://www.lockveil.app/)." },
          { tip: "A vault only helps if you remember how to open it. Write down the recovery phrase on paper when you create a vault, and keep it somewhere safe at home." },
        ],
      },
      {
        h2: "Calm also means fewer alarms",
        blocks: [
          { p: "A big part of the stress doesn't come from real attacks. It comes from messages that try to look like them: \"your account is blocked\", \"confirm the payment\", \"your parcel is waiting\". Their whole goal is to make you act fast, before you think." },
          { p: "One rule takes most of that pressure away: **urgency is the warning sign.** A bank won't ask you for a code from an SMS, and a real problem will still be there in ten minutes. Don't follow the link, open the app or call the number from the back of your card." },
          { img: { src: "/images/blog/security-nightstand.jpg", alt: "A nightstand with a glowing globe lamp, a small clock and no phone", ratio: "3 / 2" } },
          { p: "And one more thing for sleep. A phone that's set up properly doesn't need to be watched at night. Turn on Do Not Disturb or a sleep focus, and leave it outside the bedroom if you can. The CDC recommends at least 7 hours of sleep for adults ([CDC](https://archive.cdc.gov/www_cdc_gov/media/releases/2016/p0215-enough-sleep.html)), and an alert at 2 a.m. rarely needs you before morning." },
        ],
      },
      {
        h2: "A plan for one evening",
        blocks: [
          { p: "If you want to do it all at once, it takes about an hour. Make it one evening, not a new hobby." },
          { steps: [
            { title: "Lock the door", text: "Set a longer screen code, Face ID, Stolen Device Protection and Find My." },
            { title: "Move passwords out of your head", text: "Install a password manager and start with three accounts: email, bank, and the one you use most." },
            { title: "Add a second factor", text: "Turn on two-factor login with an authenticator app for the same three accounts." },
            { title: "Check the backup", text: "Make sure automatic backup is on and that the last one happened recently." },
            { title: "Clean the gallery", text: "Delete old screenshots of documents. Move what you need into a vault like [Lockveil](https://www.lockveil.app/): import from Photos, and it offers to delete the originals once the encrypted copies are saved. Write the recovery phrase on paper." },
            { title: "Give your nights back", text: "Set a sleep focus and decide where the phone sleeps." },
          ] },
          { p: "To me, balance isn't only about hours at work and hours at home. It's also about what you carry in your head. Every worry you close once and for all frees a bit of attention for the things that matter. If you want to see where else your attention goes, look at all 6 areas on the [Wheel of Life](/guides/wheel-of-life)." },
        ],
      },
    ],
    faq: [
      { q: "Does digital security really affect stress?", a: "It can. Surveys show that most people feel they have little control over their data, and people whose identity was misused often report anxiety and trouble sleeping. Setting up a few protections once gives back a sense of control, which is what lowers that background worry." },
      { q: "What is the most important thing to set up first?", a: "A strong screen lock and two-factor login on your email. Email is the key to resetting almost every other account, so protecting it protects the rest." },
      { q: "What is Lockveil?", a: "Lockveil is a private vault for iPhone for photos, videos, documents and notes. Everything is encrypted on the phone before it's saved, there's no account and no ads, and each code opens its own separate vault. Encrypted iCloud backup is free, and a recovery phrase brings everything back on a new iPhone. The free plan includes up to 3 vaults. It's in beta now, with a waitlist on lockveil.app." },
      { q: "Is the iPhone Hidden album enough for private photos?", a: "For keeping photos out of sight, often yes: it locks with Face ID. But the photos stay in your main library and iCloud Photos. If you want them kept separately and encrypted, a dedicated vault app such as Lockveil is the next step." },
    ],
    related: ["decision-fatigue", "work-life-balance", "wheel-of-life"],
    cta: {
      title: "See which area is slipping, *before* it costs you sleep",
      text: "Elegix links your goals, habits and tasks to 6 areas of life and shows every week what gets your time and what you keep putting off. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
  {
    slug: "nothing-to-hide-privacy-myths",
    person: "Edward Korytskyi",
    title: "Privacy for people with \"nothing to hide\": 6 myths we only notice after a leak",
    metaTitle: "\"I have nothing to hide\": 6 privacy myths, explained",
    description: "Elegix founder Edward Korytskyi on why \"I have nothing to hide\" misses the point of privacy, six common myths about personal data, and a 15-minute check you can do tonight.",
    label: "Blog",
    lede: "Privacy isn't about secrets. It's about who decides what happens to your life when you're not looking.",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 8,
    media: { src: "/images/blog/privacy-cover.jpg", alt: "Sunlight coming through sheer curtains in a dark room", brief: "Blog cover · a curtain, not a wall", ratio: "3 / 2", position: "50% 50%" } satisfies MediaSlot,
    takeaways: [
      "Privacy isn't about hiding something bad. It's about who controls what happens to your data and accounts.",
      "Most attacks aren't personal: leaked passwords and scam messages are tried on everyone at once.",
      "Harmless facts add up: a ZIP code, gender and date of birth are enough to likely identify most people in the US.",
      "A 15-minute check covers most of it: look up your email in known leaks, fix reused passwords, add a second factor and clean the camera roll.",
    ],
    intro: [
      { p: "Whenever privacy comes up, someone says the same thing: \"I have nothing to hide.\" For a long time I thought so too. I'm not a politician or a celebrity, I don't do anything illegal, so who cares about my data?" },
      { p: "That changed the evening I lost my phone, which I wrote about in [the previous post](/blog/digital-security-peace-of-mind). I had nothing to hide. But I suddenly had a lot to lose: my email, my cards, my photos, every account I had forgotten about. And I couldn't even list which services held my data." },
      { p: "Since then I see \"nothing to hide\" differently. It's not a wrong answer, it's an answer to the wrong question. Below are six myths I believed myself, what's behind them, and what to do instead." },
    ],
    sections: [
      {
        h2: "Myth 1: privacy is for people with secrets",
        blocks: [
          { p: "You close the bathroom door. You cover the keypad when you type your PIN. You have curtains. None of this means you're hiding a crime. It means some things are yours, and you decide who sees them." },
          { p: "Law professor Daniel Solove made this point in his well-known essay on the \"nothing to hide\" argument: it treats privacy as hiding something bad, while most privacy problems are about something else entirely. Data being collected, combined, used for things you never agreed to, or shown to the wrong people ([Solove, 2007](https://papers.ssrn.com/abstract=998565))." },
          { p: "So the real question isn't \"do I have anything to hide?\". It's \"who can do what with my life without asking me?\". That's a question about control, and control is exactly what lowers stress." },
        ],
      },
      {
        h2: "Myth 2: nobody is interested in me",
        blocks: [
          { p: "That's true. Nobody is interested in you personally. And that's the problem: most attacks don't pick a person, they pick everyone at once. A bot tries a leaked password on a thousand sites. A scam text goes to a million numbers. You don't have to be interesting, you only have to be on the list." },
          { img: { src: "/images/blog/privacy-mailboxes.jpg", alt: "A long wall of numbered metal mailboxes in a hallway", ratio: "3 / 2" } },
          { p: "And almost everyone is on the list. The breach-checking service Have I Been Pwned has collected more than 18 billion email addresses from leaked databases ([Have I Been Pwned](https://haveibeenpwned.com/)). In the US alone, people reported losing more than $12.5 billion to fraud in 2024, and the FTC received over 1.1 million identity theft reports in that year ([FTC](https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024))." },
          { p: "Ordinary people aren't the exception in these numbers. They are the numbers." },
        ],
      },
      {
        h2: "Myth 3: my data is already everywhere, so why bother",
        blocks: [
          { p: "Partly true, and that's what makes it convincing. Back in 2014 the US Federal Trade Commission looked at data brokers, companies that buy and sell information about people. One of them held information on more than 1.4 billion consumer transactions and 700 billion data elements, and some brokers sorted people by things like pregnancy or diabetes ([FTC](https://www.ftc.gov/news-events/news/press-releases/2014/05/ftc-recommends-congress-require-data-broker-industry-be-more-transparent-give-consumers-greater))." },
          { p: "But \"it already leaked\" is not the same as \"it no longer matters\". An old leak is the past. What matters is whether it opens anything new. If your password from a leaked site is the same as your email password, one old leak becomes a new problem. If every password is unique and your email has a second factor, the same leak is just noise." },
          { p: "You can't undo what's out there. You can make sure it doesn't work as a key." },
        ],
      },
      {
        h2: "Myth 4: it's just a photo",
        blocks: [
          { p: "Data that looks harmless on its own adds up quickly. Researcher Latanya Sweeney showed that three ordinary facts, a ZIP code, gender and date of birth, are enough to likely identify 87% of people in the US by name ([Sweeney, 2000](https://dataprivacylab.org/projects/identifiability/paper1.pdf))." },
          { img: { src: "/images/blog/privacy-street-photo.jpg", alt: "A person taking a photo of a bright city street at night with a phone", ratio: "3 / 2" } },
          { p: "Photos work the same way. A picture from your balcony can show your street. A phone photo usually stores where it was taken, and that location can travel with the file when you send it. On iPhone, tap Options at the top of the share sheet and turn off Location before sending." },
          { p: "And then there's the gallery itself. Next to holiday photos it usually holds a photo of a passport \"for a form\", a bank card, medical results, a contract. It's not \"just photos\". It's the most complete file on you that exists, and it opens with the same swipe as everything else." },
        ],
      },
      {
        h2: "Myth 5: if something leaks, I'll just change the password",
        blocks: [
          { p: "A password you can change in a minute. Your face, your passport number, your date of birth, your medical history and your private photos you can't. Once they're out, they stay out." },
          { p: "That's why I split things in two. What can be changed lives behind unique passwords and two-factor login. What can't be changed doesn't sit in the camera roll at all. I keep that part in [Lockveil](https://www.lockveil.app/), a private vault for iPhone." },
          { screens: [
            { src: "/images/blog/lockveil-library.webp", alt: "Lockveil library with photos and videos, everything locked and backed up today" },
            { src: "/images/blog/lockveil-unlock.webp", alt: "Lockveil sign-in screen: draw your pattern, or switch to a PIN or a password" },
          ], caption: "Lockveil: the library and the sign-in screen. Design renders from the Lockveil site." },
          { p: "Files are encrypted on the phone before they're saved, together with their names, thumbnails and notes. There's no account, no ads and no analytics. Every code opens its own separate vault, so documents and family photos don't have to share one. When you import from Photos, it offers to delete the originals from the camera roll once the encrypted copy is saved and checked." },
          { p: "The free plan includes up to 3 vaults and a free encrypted iCloud backup, with a recovery phrase to bring everything back on a new phone. It's iPhone only, on iOS 17 or later, and in beta now, with a waitlist on [the Lockveil site](https://www.lockveil.app/)." },
          { tip: "Whatever you use, write the recovery phrase on paper and keep it at home. A vault you can't open is just another thing to lose." },
        ],
      },
      {
        h2: "Myth 6: privacy is complicated",
        blocks: [
          { p: "It only feels complicated because it's usually presented as a hundred rules. You don't need a hundred. You need a short check once, and then a habit or two. Here's the one I'd do tonight. It takes about 15 minutes." },
          { steps: [
            { title: "Check your email", text: "Enter your address on [Have I Been Pwned](https://haveibeenpwned.com/) and see which leaks it was in. Don't panic at the list: it's normal. It tells you where to start." },
            { title: "Close the shared doors", text: "If a leaked site used the same password as anything else, change it there first. Start with email: it resets every other account." },
            { title: "Add a second factor", text: "Turn on two-factor login for email and bank, ideally with an authenticator app instead of SMS." },
            { title: "Look at app permissions", text: "On iPhone, open Settings, then Privacy & Security, and check which apps see your location, photos and contacts. Take back what an app doesn't need." },
            { title: "Clean the camera roll", text: "Delete old screenshots of documents and cards. Move what you still need out of the gallery, into a vault like [Lockveil](https://www.lockveil.app/)." },
          ] },
          { p: "That's it. Not a new lifestyle, one evening. The rest is two habits: a unique password for every new account, and a second look at any message that's in a hurry." },
        ],
      },
      {
        h2: "So what is privacy, then",
        blocks: [
          { p: "For me it's simple: it's the right to decide. Who sees my photos, who can reset my email, what a stranger can learn about me from one picture. I still have nothing to hide. But I have a family, money, work and a calm evening to protect, and that's more than enough reason." },
          { p: "At Elegix we look at life as 6 areas: health, relationships, spirituality, leisure, growth, and finance and career. Privacy quietly sits under all of them. If you want to see which area needs attention right now, start with the [Wheel of Life](/guides/wheel-of-life)." },
        ],
      },
    ],
    faq: [
      { q: "What's wrong with \"I have nothing to hide\"?", a: "It treats privacy as hiding something bad. Most privacy problems are about control instead: your data being collected, combined, sold or used to get into your accounts. You don't need secrets for that to hurt you." },
      { q: "How do I check if my data has leaked?", a: "Enter your email on Have I Been Pwned. It shows which known breaches included your address. If a leaked site shared a password with other accounts, change those passwords first, starting with your email." },
      { q: "Does a photo show where it was taken?", a: "Often, yes. Phone photos usually store their location, and it can be sent along with the file. On iPhone, tap Options in the share sheet and turn off Location before sending a photo." },
      { q: "What is Lockveil?", a: "Lockveil is a private vault for iPhone for photos, videos, documents and notes. Everything is encrypted on the phone before it's saved, there's no account and no ads, and each code opens its own separate vault. The free plan includes up to 3 vaults and a free encrypted iCloud backup. It's in beta now, with a waitlist on lockveil.app." },
    ],
    related: ["wheel-of-life", "decision-fatigue", "work-life-balance"],
    cta: {
      title: "Privacy is one area. *See all six* at once",
      text: "Elegix links your goals, habits and tasks to 6 areas of life and shows every week what gets your time and what you keep putting off. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
  {
    slug: "how-to-be-a-ten-out-of-ten",
    person: "Edward Korytskyi",
    title: "10 tips on how to be a 10 out of 10",
    metaTitle: "How to be a 10 out of 10: 10 things worth investing in",
    description: "Elegix founder Edward Korytskyi on what makes a person a real 10 out of 10: languages, sport, sleep, checkups, books, skills that pay, priorities, people, and a weekly look at your whole life.",
    label: "Blog",
    lede: "Not looks and not luck. Ten boring investments in yourself that pay back every year.",
    published: "2026-12-27",
    updated: "2026-12-27",
    minutes: 9,
    media: { src: "/images/blog/tenoften-cover.jpg", alt: "Atomic Habits, The Psychology of Money and The Diary of a CEO lying on a bed", brief: "Blog cover · Edward's books", ratio: "3 / 2", position: "50% 50%" } satisfies MediaSlot,
    takeaways: [
      "Being a 10 out of 10 isn't a score from other people. It's what you invest in yourself every week: body, mind, skills and people.",
      "Health comes first: regular sport, at least 7 hours of sleep and checkups before something hurts.",
      "Languages, books and skills that pay, like sales, marketing, IT or a blog, grow in value the longer you invest in them.",
      "None of it works without priorities: fewer things, health ahead of deadlines, and one honest look at all 6 areas of life every week.",
    ],
    intro: [
      { p: "People like to rate each other: a 7, an 8, a 10 out of 10. Usually the rating is about looks, money or status. I think a real 10 out of 10 is something else. It's a person who keeps investing in themselves: in their body, their head, their skills and the people around them." },
      { p: "I wasn't always like that. At 20 I weighed 48 kilograms, about 106 pounds, worked 20 hours a day and invested only in work. I wrote about it in [my story](/about/stories/why-i-built-elegix). Below are the 10 things I invest in now, and that I'd start with if I had to begin again." },
    ],
    sections: [
      {
        h2: "1. Learn foreign languages",
        blocks: [
          { p: "A language isn't a line on a CV. It's access. About half of all websites are in English, 49.4% of the ones whose language is known, while Ukrainian is 0.6% ([W3Techs](https://w3techs.com/technologies/overview/content_language)). The best courses, books, research and communities are mostly in a language other than your own." },
          { p: "Right now I'm learning Spanish. I also know English, I studied German, and I speak two native languages fluently, Ukrainian and Russian. Each new language has opened people, books and work to me that I wouldn't have reached otherwise." },
          { p: "You don't need talent for this. You need a little every day: 20 minutes with an app, a series without dubbing, a book you've already read in your own language. And sooner or later, real conversations, because a language you only read stays half learned." },
        ],
      },
      {
        h2: "2. Invest in your body: sport",
        blocks: [
          { p: "Sport is what pulled me out of burnout. I started at home, moved to calisthenics, then to the gym. In a year I went from 48 to 65 kilograms, about 143 pounds. Now I do 10 pull-ups with 25 kilograms of added weight, and in calisthenics I hold a handstand and do handstand push-ups, even though the handstand alone didn't work for months." },
          { img: { src: "/images/blog/tenoften-mirror.jpg", alt: "Edward Korytskyi from behind, taking a photo of his back in a round mirror", ratio: "3 / 2" } },
          { p: "I always pull my team and my friends into sport too. I want to be around people who value their body and their health, because we only get one, and it's on us to look after it." },
          { team: { person: "Alina Krupa", text: "Edward and I work online, so our only shared gym is a chat: he sends his workouts and waits for mine. No lectures, just every day. A few months in, I noticed I had more energy at work, and now training is simply part of my week, not a feat." } },
          { p: "The minimum is smaller than it seems. The WHO recommends 150 to 300 minutes of moderate activity a week for adults, plus strength training at least twice a week ([WHO](https://www.who.int/news-room/fact-sheets/detail/physical-activity)). That's about 20 to 40 minutes a day. A walk counts. What matters is not the perfect program but a habit you don't skip." },
        ],
      },
      {
        h2: "3. Sleep as if it's part of the job",
        blocks: [
          { p: "Once, because of a deadline, I didn't sleep for 5 days straight. The project didn't get done faster. By the end I couldn't function at all, and then I slept for 2 days. Since then I don't treat sleep as a reserve I can borrow from." },
          { p: "The CDC recommends at least 7 hours a night for adults, and about a third of American adults don't get that ([CDC](https://archive.cdc.gov/www_cdc_gov/media/releases/2016/p0215-enough-sleep.html)). Sleep is the cheapest investment on this list: it costs nothing and makes everything else work better, from training to decisions." },
          { p: "What helps me: going to bed at the same time, no phone in bed and no work late in the evening. Boring, but it works." },
        ],
      },
      {
        h2: "4. Do checkups before something hurts",
        blocks: [
          { p: "Most of us go to the doctor when something already hurts. But many problems don't hurt for years. High blood pressure affects 1 in 3 adults worldwide, and nearly half of people who have it don't know ([WHO](https://www.who.int/en/news/item/19-09-2023-first-who-report-details-devastating-impact-of-hypertension-and-ways-to-stop-it))." },
          { p: "So once a year I'd do a basic check: blood pressure, a general blood test, sugar and cholesterol, a dentist. Which tests make sense for your age is a question for your doctor, not for a blog. The point is to go while you're healthy, not only when you're not." },
          { p: "Myself, I regularly check my teeth and do blood tests. Not because something hurts, but simply to know for sure that everything is okay." },
        ],
      },
      {
        h2: "5. Invest in your mind: books, psychology, philosophy",
        blocks: [
          { p: "A book is the cheapest way to borrow someone's 20 years of experience. One book, Essentialism by Greg McKeown, changed how I choose projects more than any course did." },
          { img: { src: "/images/blog/tenoften-books.jpg", alt: "A stack of books: The Psychology of Money, The Diary of a CEO, Atomic Habits and Think and Grow Rich", ratio: "4 / 5" } },
          { p: "There's even a link with health. In a Yale study of 3,635 people over 50, those who read books lived about 23 months longer than those who didn't read at all ([Bavishi, Slade and Levy, 2016](https://ideas.repec.org/a/eee/socmed/v164y2016icp44-48.html)). It's a link, not proof that books add years, but it's a nice one." },
          { p: "I'd read three kinds of books. **Psychology**, to understand why you do what you do and how habits and emotions work. **Philosophy**, to have your own answer to the question of what a good life is. And books on your craft, so that the next tip works." },
          { p: "Besides Essentialism, two more books changed something for me: The Diary of a CEO by Steven Bartlett and The Psychology of Money by Morgan Housel." },
          { team: { person: "Yevhenii Bohomol", text: "Edward keeps sharing what he reads, and it’s contagious. Through him I picked up The Psychology of Money, and now I read a little every day instead of scrolling before bed." } },
        ],
      },
      {
        h2: "6. Invest in skills that pay",
        blocks: [
          { p: "Some skills raise your value in any job and any country. I'd name four: **selling**, **marketing**, **IT** and **a blog**. Selling teaches you to explain why something is worth it. Marketing teaches you to find the people it's for. IT gives you tools, and a blog gives you a voice and people who know you." },
          { p: "These are high-income skills: they're paid well because few people do them well. And the market keeps moving. Employers expect 39% of the key skills needed at work to change by 2030, and the fastest-growing are AI and big data, networks and cybersecurity, and technological literacy ([World Economic Forum](https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-jobs-of-the-future-and-the-skills-you-need-to-get-them/))." },
          { p: "My rule is simple: one skill at a time, and in practice, not only in theory. Sell something small, run one ad campaign, build one simple page, publish ten posts. You learn more from one real attempt than from three courses." },
          { p: "I went this way myself. I owned a design agency and worked as a senior Product UX/UI designer. Now I build my own startups as an owner, surrounded by strong people. Each step grew out of skills I had invested in before." },
        ],
      },
      {
        h2: "7. Set priorities",
        blocks: [
          { p: "For a long time I thought the problem was time management: tighter schedules, more apps, a smarter to-do list. It didn't help, because there were simply too many things. What helped was the opposite: **I stopped taking projects I didn't need.**" },
          { p: "A priority is not what you add to the list. It's what you're ready to remove for it. If everything is important, nothing is. So when I take on something new, I ask one question: what am I giving up for it? If the answer is sleep, sport or people, I don't take it." },
          { p: "If you find it hard to choose, there's a separate guide on [how to choose priorities in life](/guides/how-to-choose-priorities-in-life)." },
        ],
      },
      {
        h2: "8. Put your health at the top of your priorities",
        blocks: [
          { p: "This is the tip I'd underline twice. Health is the area that pays for every other one. Without it you can't work, train, learn or be there for the people you love." },
          { p: "In practice, it means one thing: when health and a deadline compete, health wins. Training is in the calendar like a meeting. Sleep isn't moved for \"one more hour of work\". A checkup isn't put off until \"after the launch\". I learned this at 48 kilograms. I hope you learn it earlier." },
          { p: "That's also why our team works [four days a week with Wednesday off](/blog/four-day-week-wednesday-off). It's a rule that puts people ahead of work, not after it." },
          { team: { person: "Maksym Zhuravskyi", text: "The free Wednesday changed more than I expected. I finally have time for training and checkups, and on Thursday I come back to work rested, not just recovering." } },
        ],
      },
      {
        h2: "9. Invest in people",
        blocks: [
          { p: "When you're busy with yourself and your work, people quietly fall off first. Friends you haven't called in months, parents you see on holidays, a partner who gets what's left of you in the evening." },
          { img: { src: "/images/area-people.jpg", alt: "Friends clinking glasses of red wine over dinner", ratio: "3 / 2" } },
          { p: "The Harvard Study of Adult Development has followed people for more than 85 years. The best predictor of who would be happy and healthy at 80 wasn't money or success. In the words of its director, Robert Waldinger, \"it was satisfaction in their relationships\" ([Harvard Gazette](https://news.harvard.edu/gazette/story/2023/02/work-out-daily-ok-but-how-socially-fit-are-you/))." },
          { p: "So I treat relationships like training: regularly and on purpose. One call a week to someone you miss, one evening without phones, one plan with friends that you don't cancel." },
        ],
      },
      {
        h2: "10. Look at your whole life once a week",
        blocks: [
          { p: "Everything above has one weak spot: it's easy to invest in one area and forget the others. That's how I once invested everything in work and lost my health. And people who live in the gym sometimes forget about money or friends." },
          { p: "So the last tip is about balance. Once a week, look honestly at all 6 areas of your life: health, relationships, spirituality, leisure, growth, and finance and career. Not to be perfect in each, but to see which one you've stopped noticing. Start with the [Wheel of Life](/guides/wheel-of-life), and make it a habit with a short [weekly review](/guides/weekly-review)." },
          { p: "To me, a 10 out of 10 isn't a person who has everything. It's a person who chooses where their time goes, every week. In Valencian, Elegix means \"choose\". That's exactly why I'm building it." },
        ],
      },
    ],
    faq: [
      { q: "What does it mean to be a 10 out of 10?", a: "It's less about looks or status and more about what you invest in yourself: health, a sharp mind, skills that pay, good relationships and clear priorities. A 10 out of 10 is someone who keeps growing in all areas of life, not only in one." },
      { q: "Where should I start if I want to improve myself?", a: "Start with health: regular sleep, a little movement every day and a basic checkup. Everything else, from learning to work, goes better on top of it. Then pick one more area, like a language or a skill, and invest a little in it every day." },
      { q: "What are high-income skills?", a: "Skills that are paid well because they're in demand and few people do them well, like selling, marketing, programming and other IT skills, and building an audience with a blog. The World Economic Forum names AI and big data, cybersecurity and technological literacy among the fastest-growing skills to 2030." },
    ],
    related: ["wheel-of-life", "how-to-choose-priorities-in-life", "goals-for-every-area-of-life"],
    cta: {
      title: "See which area you invest in, and *which one you forgot*",
      text: "Elegix links your goals, habits and tasks to 6 areas of life and shows every week what gets your time and what you keep putting off. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
  {
    slug: "how-i-choose-my-circle",
    person: "Edward Korytskyi",
    title: "How I choose the people around me",
    metaTitle: "How to choose your circle: why I stay around people smarter than me",
    description: "Elegix founder Edward Korytskyi on finding a circle where you’re not the smartest one: his studio, his first project, startup incubators, what he walked away from, and how an introvert spots his people.",
    label: "Blog",
    lede: "I’m an introvert, and new people don’t come easily to me. But the people who changed me most are the ones next to whom I’m not the smartest.",
    published: "2026-12-29",
    updated: "2026-12-29",
    minutes: 6,
    media: { src: "/images/blog/circle-laptop.jpg", alt: "Edward’s laptop with app mockups in a coworking space", brief: "Blog cover · Edward’s laptop", ratio: "3 / 2", position: "50% 50%" } satisfies MediaSlot,
    takeaways: [
      "Habits, ambitions and even weight spread through the people around you, so your circle is one of your biggest decisions.",
      "I deliberately look for people smarter than me: when hiring, on projects and in startup incubators.",
      "Around the right people mistakes aren’t scary, because there a mistake means experience, not a verdict.",
      "My signs of “my” kind of person: wants to change their life, keeps their health in shape, does something for themselves and others, and grows in every area.",
    ],
    intro: [
      { p: "There’s a well-known idea that you’re the average of the five people you spend the most time with. For a long time I took it as a motivational line. Then I saw how my life changed when the people around me changed." },
      { p: "I’m an introvert. Meeting people is hard for me, and big crowds aren’t my thing. So I don’t collect people, I choose them. Below is how I got here, where I find these people, and what I had to walk away from." },
    ],
    sections: [
      {
        h2: "The first time I was among stronger people",
        blocks: [
          { p: "It happened when I started my design studio. I quickly understood that if I hired people weaker than me, the studio would never grow past me. So I started looking for stronger people, both to have the right circle and to bring real value to clients." },
          { p: "That’s how I met people from different fields: marketers, salespeople, designers, developers. When I started building my first project, I worked with them on purpose and looked for people much smarter than me." },
          { img: { src: "/images/blog/circle-friends.jpg", alt: "Friends lifting a smiling Edward Korytskyi in the evening under string lights", ratio: "4 / 5" } },
          { p: "Then came startup incubators. That was the first time I was surrounded by people just as driven, all building something of their own. Nobody asked why you’d bother. Everyone asked how they could help." },
        ],
      },
      {
        h2: "What changed",
        blocks: [
          { p: "My whole attitude to hiring and to the people around me changed. I used to be afraid of looking like the weakest person in the room. Now I look for that room, because that’s where I grow fastest." },
          { p: "The main thing I learned: around the right people you can keep trying until it works, and nobody will judge you. It’s better to make a mistake and learn than never to start. In a weak circle a mistake is gossip, in a strong one it’s experience people share." },
        ],
      },
      {
        h2: "Why your circle matters more than it seems",
        blocks: [
          { p: "This isn’t just a feeling. In a well-known study in the New England Journal of Medicine, researchers followed a social network of more than 12,000 people for 32 years. A person’s chances of becoming obese rose by 57% if a friend became obese ([NEJM](https://www.nejm.org/doi/full/10.1056/NEJMsa066082))." },
          { p: "If even weight spreads this way, habits, ambitions and attitudes to health spread even more. You pick up when people go to bed, how much they read, how they talk about money, and what they treat as normal." },
        ],
      },
      {
        h2: "How I tell if someone is right for me",
        blocks: [
          { p: "Honestly, for an introvert this is hard. I don’t have a test for the first five minutes of a conversation. But there are a few things I notice over time:" },
          { list: [
            "**They want to change their life.** Not just complaining, but doing something, even in small steps.",
            "**They keep their health in shape.** Sport, sleep, food. To me it shows how a person treats themselves.",
            "**They do something for themselves and for others.** Their own project, helping, mentoring, volunteering.",
            "**They grow in every area.** Not only work, but also books, languages, hobbies, relationships.",
          ] },
          { p: "I don’t need someone to be perfect at everything. I need them to be moving." },
        ],
      },
      {
        h2: "Where I find these people",
        blocks: [
          { list: [
            "**Work and hiring.** The simplest way to be among stronger people: hire them and work with them.",
            "**Startup incubators.** Everyone there is building something, so conversations get to the point fast.",
            "**Events and communities.** Conferences, meetups, online communities around shared interests.",
            "**Sport.** People who train regularly are usually just as disciplined in other things.",
          ] },
          { p: "For an introvert, the best places are the ones where you do something together: train, build a product, solve a problem. You don’t have to invent small talk there, the connection just happens." },
        ],
      },
      {
        h2: "The circle I walked away from",
        blocks: [
          { p: "I used to play a lot of video games. With that came a circle where every conversation was about games. It didn’t really lead me anywhere." },
          { p: "The second was my old school circle from my hometown. They’re not bad people, they just didn’t have ambitions, and I wanted a different life. We started moving in different directions, and I stopped holding on to what no longer fit." },
          { p: "Leaving a circle doesn’t mean judging anyone. It means being honest about where you want to go and spending your time with people heading the same way." },
        ],
      },
    ],
    faq: [
      { q: "How do I find the right circle as an introvert?", a: "Look for places where people do something together rather than just talk: sports clubs, startup incubators, work projects, communities around your field. There, you connect through a shared task and don’t have to invent what to talk about." },
      { q: "Is it true that you’re the average of the five people around you?", a: "It’s a simplification, but there’s truth in it. A study in the New England Journal of Medicine found that a person’s chances of becoming obese rose by 57% if a friend became obese. Habits and norms really do spread through the people around you." },
      { q: "How do I leave an old circle without hurting people?", a: "You don’t need dramatic breakups. It’s enough to be clear about what you want and gradually spend more time with people heading the same way. Old ties can stay warm, they just won’t take up all your time." },
    ],
    related: ["wheel-of-life", "work-life-balance", "goals-for-every-area-of-life"],
    cta: {
      title: "See how much time you *give to people*",
      text: "Elegix links your goals, habits and tasks to 6 areas of life, relationships included, and shows each week where your time goes. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
  {
    slug: "evenings-without-a-phone",
    person: "Edward Korytskyi",
    title: "My phone goes to bed before I do",
    metaTitle: "Evenings without a phone: my rule for screens after 9 pm and in the morning",
    description: "Elegix founder Edward Korytskyi on putting the phone and laptop away in the evening: what the research says about screens and after-hours messages, his own evening and morning rule, what he does instead, and how to try it without willpower.",
    label: "Blog",
    lede: "I deleted social media a long time ago. The phone itself stayed, and it kept taking my evenings.",
    published: "2027-01-02",
    updated: "2027-01-02",
    minutes: 8,
    media: { src: "/images/blog/phone-cover.jpg", alt: "Edward Korytskyi smiling in a golden field under a blue sky", brief: "Blog cover · Edward in a field", ratio: "3 / 2", position: "35% 40%" } satisfies MediaSlot,
    takeaways: [
      "A bright screen in the evening makes it harder to fall asleep: in a Harvard study, people reading on a tablet before bed fell asleep later and felt sleepier the next morning.",
      "It’s not only the light. Simply expecting a work message after hours keeps the head at work, and people who checked email less often felt less stressed.",
      "My rule: after 9 or 10 pm no phone and no laptop, and in the morning I don’t pick up the phone until I’ve eaten and washed.",
      "It works when the phone is replaced with something: for me that’s books, walks, the gym and the stars from the roof.",
      "Since then my sleep is much better, my mornings are more productive, and I feel better when I wake up.",
    ],
    intro: [
      { p: "In [my story](/about/stories/why-i-built-elegix) I wrote that I deleted social media when I realised scrolling was eating the little time I had. Now I only create content, I don’t consume it. But the phone didn’t go anywhere: messages, work chats, one more look at the mail before bed." },
      { p: "My work is online. That means a constant stream of thoughts and a huge amount of screen time in general: all day I move between the phone and the laptop, and in the evening it’s hard to switch the head off. The day doesn’t end when work ends. It ends when the screen goes dark." },
      { p: "So I made a simple rule for the evening and the morning. Below is why I started there, what the rule is, what I do instead, what changed, and where I still slip." },
    ],
    sections: [
      {
        h2: "Why the evening, exactly",
        blocks: [
          { p: "I used to think the problem was only lost time. It turned out it’s also sleep. In a study at Brigham and Women’s Hospital, people read for about 4 hours before bed for five evenings in a row: either on a tablet or from a printed book. After the tablet they took about 10 minutes longer to fall asleep, their evening melatonin was about half as high, their body clock shifted by more than an hour and a half, and the next morning they were sleepier ([Chang et al., PNAS, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4313820))." },
          { p: "Ten minutes doesn’t sound like much. But it’s every evening, and on top of it the body clock moves later, so the whole next day starts a little broken. What struck me most was the last part: people felt worse in the morning even though they had been lying in bed the same amount of time." },
          { p: "And that’s only the light. On top of it there is everything the phone brings with it: a work message at 11 pm, a thought you can’t put down, an “I’ll just check” that turns into an hour. After my [burnout](/blog/how-i-recovered-from-burnout), sleep is the first thing I protect, so the evening was the obvious place to start." },
        ],
      },
      {
        h2: "Why it’s harder when you work online",
        blocks: [
          { p: "When your work lives in a laptop and a phone, there’s no office door to close. The same screen holds work, friends, news and rest. Every buzz could be a client, a teammate or a bug, so you check. And the head never gets the signal that the working day is over." },
          { p: "Researchers at Virginia Tech, Lehigh and Colorado State looked at exactly this. They found that it isn’t the time spent on after-hours email that wears people out most, but the expectation of it: knowing a message might come is enough to keep you from switching off, and over time that leads to emotional exhaustion ([Virginia Tech, 2016](https://news.vt.edu/articles/2016/08/expectations-pamplin.html))." },
          { p: "The good news is that the opposite also works. In a study at the University of British Columbia, 124 people spent one week checking email only three times a day and another week checking as often as they liked. In the week with fewer checks they felt noticeably less stressed ([UBC, 2014](https://psych.ubc.ca/news/checking-your-email-less-can-help-reduce-stress-new-study-by-phd-candidate-kostadin-kushlev/)). Nobody stopped working. They just stopped being on call every minute." },
        ],
      },
      {
        h2: "My rule",
        blocks: [
          { p: "It’s simple: **after 9 or 10 pm I try to put the phone away.** And not only the phone, the laptop too. For me the laptop is work, and if it’s open, the working day isn’t over." },
          { p: "I can do anything I like in the evening, except look at a screen. That’s the whole rule. I don’t count minutes or fight for a perfect 9:00. A window between 9 and 10 is easier to keep than an exact time, and keeping it most evenings matters more than keeping it perfectly." },
          { tip: "A rule that fits in one sentence is a rule you’ll remember at 10 pm, when you’re tired and the phone is right there." },
        ],
      },
      {
        h2: "The morning matters as much as the evening",
        blocks: [
          { p: "The morning has a rule too. I try not to grab the phone straight away. First I eat, wash and get myself together, and only then pick it up." },
          { p: "The first thing you see in the morning sets the tone for the day. If it’s messages, the day starts with other people’s requests, and you spend it reacting. If it’s breakfast and a shower, the day starts with you. The messages will still be there in half an hour, and by then you’ll answer them with a clear head." },
          { p: "Together, the evening and the morning make a kind of frame around sleep: a few hours at each end of the night when the phone isn’t part of my life." },
        ],
      },
      {
        h2: "What I do instead",
        blocks: [
          { p: "Taking the phone away isn’t enough: the evening needs something to fill it, otherwise your hand reaches for it by itself. Here’s what fills mine:" },
          { list: [
            "**I read.** A book is the best way I know to let the day go. It’s slow, it doesn’t buzz, and it doesn’t ask me to answer anything.",
            "**I walk.** Just to move and breathe after a day at the desk. Thoughts that were spinning all day settle down on their own.",
            "**Sometimes I go to the gym.** An evening workout clears the head better than any feed.",
            "**I look at the stars from the roof of the house.** It sounds romantic, but it’s simply the quietest part of my day.",
          ] },
          { p: "None of these are about being productive. The point of the evening is to give the brain a rest from screens, not to fit in one more task without a screen." },
        ],
      },
      {
        h2: "What changed",
        blocks: [
          { p: "In these hours I feel great. It’s the time when I give my brain a rest from screens, after a whole day of them." },
          { p: "The biggest change is sleep: it became much better and deeper. The morning got more productive too, because there’s nothing pulling me away from the start, and I simply feel better when I wake up." },
          { p: "None of this needed a special app, a digital detox retreat or an iron will. Just a time after which the screens go dark, and a plan for what to do instead." },
        ],
      },
      {
        h2: "Where I slip",
        blocks: [
          { p: "I don’t keep it perfectly. When something urgent needs doing, or work is the area that comes first right now, I can stay up late at the laptop." },
          { p: "I don’t treat that as a failure. One late evening doesn’t cancel the rule: the next evening I simply put the phone away again at 9 or 10. The rule is there so that late evenings stay the exception, not the norm." },
          { p: "What I watch for is a pattern. One late night for a launch is normal. A whole week of them means work has quietly taken over the other areas of life, and that’s worth noticing before it turns into tiredness you can’t sleep off." },
        ],
      },
      {
        h2: "How to try it yourself",
        blocks: [
          { steps: [
            { title: "Pick a time", text: "One time, or a window like mine, after which the phone is put away. Better an hour before sleep than a perfect rule you won’t keep." },
            { title: "Give the phone its own place", text: "A charger in the hall or the kitchen, not next to the bed. If the phone is your alarm, a cheap alarm clock solves it." },
            { title: "Let the phone help", text: "Turn on a sleep or focus mode that lets through only the people who really matter, and switch off notifications from apps that aren’t people." },
            { title: "Tell the people who matter", text: "Family and the team should know you’re unreachable after this time, and how to reach you if it’s really urgent. It removes the “what if someone writes” feeling." },
            { title: "Replace, don’t just remove", text: "Put a book, a walk or a conversation in the slot where the phone used to be. Something you actually want to do. Leave the book where the phone used to lie." },
            { title: "Start with three evenings", text: "Not the whole week at once. When three evenings become normal, add the rest, and then add the morning." },
            { title: "Look back once a week", text: "At your [weekly review](/guides/weekly-review), check how you slept and which evenings worked. It’s easier to keep a rule when you see what it gives you." },
          ] },
          { tip: "“No screens after 9 or 10 pm” is on my own [not-to-do list](/guides/not-to-do-list). Put your rule on yours: a rule written down is harder to quietly forget." },
        ],
      },
    ],
    faq: [
      { q: "How long before bed should I stop using my phone?", a: "Start with an hour. In the Harvard study the reading took place over about 4 hours before bed, and the later and brighter the screen, the stronger the effect. An hour without a screen is a realistic start that you can extend later." },
      { q: "Does night mode or a blue light filter solve it?", a: "It softens the light, but not the rest: messages, news and the “just one more” that keeps you up. Putting the phone away works on both." },
      { q: "Is the laptop a problem too, or only the phone?", a: "Any bright screen gives the same light, and for people who work online the laptop is also where work lives. If it’s open, the working day isn’t really over, so it’s worth putting it away too." },
      { q: "What if I work online and people expect me to answer in the evening?", a: "Agree on one channel for real emergencies, such as a phone call, and tell people when you’re offline. Research from Virginia Tech found that the expectation of after-hours messages is what wears people out most, so making the rules clear helps even if the messages don’t stop completely." },
      { q: "What if I use my phone as an alarm?", a: "Buy a simple alarm clock and charge the phone outside the bedroom. It’s the cheapest change with the biggest effect, because the phone is no longer the last and the first thing you see in the day." },
    ],
    related: ["weekly-review", "not-to-do-list", "signs-of-burnout"],
    cta: {
      title: "See how you sleep and rest, *not just how you work*",
      text: "Elegix links your goals, habits and tasks to 6 areas of life, health and leisure included, and shows each week which one is slipping. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
];

export const postHref = (p: Pick<BlogPost, "slug">) => `/blog/${p.slug}`;

/** The posts in a site language, newest first. */
export function postsOf(lang: Lang) {
  const list = [...(lang === "uk" ? UK_POSTS : POSTS)].sort((a, b) => b.published.localeCompare(a.published));
  return { POSTS: list, postBySlug: (slug: string) => list.find((p) => p.slug === slug) };
}

/** Someone on the team in a site language (name, role, photo), from their English name. */
export function teamMember(lang: Lang, person: string) {
  const i = contentOf("en").TEAM.members.findIndex((m) => m.name === person);
  return i < 0 ? undefined : contentOf(lang).TEAM.members[i];
}

/** The comments that may show on this build: real ones always, drafts on previews only. */
export const visibleComments = (p: BlogPost) => (p.comments ?? []).filter((c) => !c.draft || SHOW_DRAFTS);
