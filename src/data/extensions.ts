/**
 * The content spine for sneat.app.
 *
 * The rules that shape every string in this file, because they are easy to erode one edit at a time:
 *
 *  - Sell the scene, never the feature. If a line would fit on a competitor's
 *    feature grid, it is wrong.
 *  - `plain` leads, `name` follows. Nobody knows what "who's actually doing it"
 *    is called; everyone knows what it means.
 *  - **`name` is what the space menu says, never the codename.** "Calendarius"
 *    is a name a user never meets — they open the app and the menu says
 *    Calendar. Marketing a codename invents a product that doesn't exist from
 *    their side, and sends them hunting for something they won't find.
 *    Codenames (`id`) are ours; they stay out of anything a person reads.
 *    sneat.co is the opposite case — that audience is buying the module, so it
 *    uses Calendarius.app there.
 *  - `connections` are 2-4 only, chosen for what a USER would feel — never for
 *    what depends on what. An engineering dependency is not a connection.
 *  - `status` is truthful, always. See STATUS_NOTE below.
 *  - `saves` never contains an invented figure. Frame the payoff as what stops
 *    happening, not as a number we cannot measure.
 */
import type { ImageMetadata } from 'astro';

import calendarPhoto from '../assets/photos/ext-calendar.jpg';
import contactsPhoto from '../assets/photos/ext-contacts.jpg';
import remindiusPhoto from '../assets/photos/ext-remindius.jpg';
import debtusPhoto from '../assets/photos/ext-debtus.jpg';
import eventiusPhoto from '../assets/photos/ext-eventius.jpg';
import listusPhoto from '../assets/photos/ext-listus.jpg';
import assetusPhoto from '../assets/photos/ext-assetus.jpg';
import documentusPhoto from '../assets/photos/ext-documentus.jpg';
import budgetusPhoto from '../assets/photos/ext-budgetus.jpg';
import sizeusPhoto from '../assets/photos/ext-sizeus.jpg';
import trackusPhoto from '../assets/photos/ext-trackus.jpg';
/**
 * Yardius uses the screwdriver photo: it IS the screwdriver story.
 */
import yardiusPhoto from '../assets/photos/home-scene-screwdriver.jpg';

/**
 * STATUS_NOTE — what these mean, and why they are not marketing decisions.
 *
 *  live     — you can log into sneat.app today, find it in the menu, use it.
 *  building — real code exists and is being wired into sneat.app now.
 *  planned  — designed and specified, no code.
 *
 * "Live" means usable *inside sneat.app*, not "exists somewhere in the Sneat
 * ecosystem". Some modules run as their own standalone app while not being
 * reachable from sneat.app — labelling those "live" here would be a broken
 * promise to someone who signs up expecting to find them.
 *
 * Check a module in the app itself before promoting it to `live`. A roadmap or
 * another landing page describes intent, not what a person can open.
 *
 * Reminders live inside Calendar, so `building` is right for that card: the part
 * it describes, a reminder that belongs to someone else, is still coming.
 *
 * The modules are live, but most connections between them are not. The
 * `because` lines describe the design, and the homepage's #status section says
 * so plainly. Do not remove it.
 */
export type ExtensionStatus = 'live' | 'building' | 'planned';

export const STATUS_LABEL: Record<ExtensionStatus, string> = {
  live: 'Live now',
  building: 'Coming soon',
  planned: 'Designed, not built',
};

/** A link to another module, written as the user would feel it. */
export interface Connection {
  /** Extension.id of the other module. */
  id: string;
  /** Why it matters to a person — never "X depends on Y". */
  because: string;
}

/** An everyday scene. Never a feature. */
export interface Story {
  emoji: string;
  title: string;
  /** The situation, as it actually happens. */
  scene: string;
  /** Life today. */
  without: string;
  /** Life with it — quieter, not louder. */
  with: string;
}

export interface Extension {
  /** Our codename (calendarius, debtus...). Internal. Never rendered. */
  id: string;
  slug: string;
  /**
   * The product name **exactly as the space menu shows it** — "Sneat Calendar",
   * not "Calendarius". This is what a user will actually look for once they're
   * inside the app, so it has to match what they'll see.
   *
   * Events is the one exception: the menu label differs from this copy.
   */
  name: string;
  /** The human, emotional name. Leads everywhere a person reads. */
  plain: string;
  emoji: string;
  status: ExtensionStatus;
  /** Calendar + Contacts. Rendered as the spine, never as another tile. */
  foundational?: boolean;
  /** One-line emotional promise. */
  lead: string;
  /** The everyday pain, in the reader's own words. */
  problem: string;
  stories: Story[];
  connections: Connection[];
  saves: { time: string; money?: string };
  photo: { src: ImageMetadata; alt: string };
  seoTitle: string;
  seoDescription: string;
}

export const extensions: Extension[] = [
  // ─── The spine ────────────────────────────────────────────────────────────
  {
    id: 'calendar',
    slug: 'calendar',
    name: 'Sneat Calendar',
    plain: 'When things happen',
    emoji: '📅',
    status: 'live',
    foundational: true,
    lead: 'Everything in your life happens at a time. This is where they all finally meet.',
    problem:
      'Your week is spread across five apps, three group chats and a note on the fridge. None of them know about each other — so you are the thing holding them together. That is the job nobody applied for.',
    stories: [
      {
        emoji: '🎂',
        title: 'The birthday you nearly missed',
        scene:
          "Your sister's birthday is Thursday. You know this. You have known this for thirty-one years.",
        without:
          "It lives in your head right up until the moment it doesn't, and then you are typing happy birthday!! at nine in the evening like you didn't mean it.",
        with: 'It was already there — she is in your contacts, and that is simply a fact about her. You heard about it on Sunday, while you could still do something about it.',
      },
      {
        emoji: '📮',
        title: 'The renewal',
        scene: 'The car insurance renews on the 3rd.',
        without:
          'You find out on the 4th, when it has already renewed itself at a number you would never have agreed to.',
        with: 'It landed on the calendar the day the policy did, because the policy knows its own dates. You had three weeks to look around.',
      },
    ],
    connections: [
      {
        id: 'contacts',
        because:
          "Birthdays and anniversaries aren't things you enter. They're just true, because the person is already there.",
      },
      {
        id: 'debtus',
        because:
          '"Dave pays me back Friday" stops being something you have to remember and starts being something that\'s simply happening on Friday.',
      },
      {
        id: 'eventius',
        because:
          'A gathering is a date before it is anything else. Pick the day once and everyone already has it.',
      },
      {
        id: 'remindius',
        because:
          'The calendar knows when. This knows who — and whether it actually got done.',
      },
    ],
    saves: {
      time: 'The background hum of remembering dates — the tax you pay all week for things that happen once',
    },
    photo: {
      src: calendarPhoto,
      alt: "A couple at a kitchen whiteboard working out the week's errands together, one of them writing the list",
    },
    seoTitle: 'Calendar — the one place everything in your life shows up',
    seoDescription:
      'A calendar that fills itself in from the rest of your life: birthdays from contacts, renewals from paperwork, and repayments from debts.',
  },
  {
    id: 'contacts',
    slug: 'contacts',
    name: 'Sneat Contacts',
    plain: 'The people who matter',
    emoji: '👥',
    status: 'live',
    foundational: true,
    lead: 'Not an address book. The people your life actually involves — and how.',
    problem:
      "Your phone knows Dave's number. It doesn't know Dave is your brother-in-law, has had your drill since March, is coming on Saturday, and still owes you for the tickets. You know all that. That's the problem — only you do.",
    stories: [
      {
        emoji: '🧠',
        title: 'Everything you know about Dave',
        scene:
          'Dave is one person. Your phone has him in six places: contacts, WhatsApp, the calendar, a note, a bank transfer, and your memory.',
        without:
          'None of them talk. So the only complete picture of Dave is the one in your head, and it goes out of date the moment you stop thinking about it.',
        with: 'There is one Dave. Everything that involves him hangs off him — and stays there, whether or not you are thinking about it.',
      },
    ],
    connections: [
      {
        id: 'calendar',
        because:
          'Knowing someone means knowing their dates. You never type a birthday twice.',
      },
      {
        id: 'debtus',
        because:
          'Money between people is about the person, not the amount. It sits with them.',
      },
      {
        id: 'yardius',
        because:
          "Your drill is at Dave's. That's a fact about Dave, and it's the kind of fact you shouldn't have to store yourself.",
      },
    ],
    saves: {
      time: 'The re-typing. And the quiet mental filing you do for every person you know',
    },
    photo: {
      src: contactsPhoto,
      alt: 'Five friends around a table in a lived-in apartment at golden hour, sunset through the window',
    },
    seoTitle: 'Contacts — the people in your life, and how they connect',
    seoDescription:
      "An address book that understands your life: who's related, what they've borrowed, what they owe, and when you last saw them.",
  },

  // ─── Everyday ─────────────────────────────────────────────────────────────
  {
    id: 'yardius',
    slug: 'borrow-and-lend',
    name: 'Sneat Lending',
    plain: 'Borrow & lend',
    emoji: '🪜',
    status: 'planned',
    lead: 'Your drill has been at Dave’s for five weeks. You both know. Neither of you wants to be the one to bring it up.',
    problem:
      "Half the things you'd go out and buy, somebody you already know owns and uses twice a year. But asking feels like an imposition, and getting it back is somehow worse than never lending it.",
    stories: [
      {
        emoji: '🪛',
        title: 'The screwdriver',
        scene: 'Dave borrowed your screwdriver in March. It is now May.',
        without:
          "You have written the text four times and deleted it four times. It's a screwdriver. It's not about the screwdriver. You buy another screwdriver.",
        with: 'It came up with him last week — gently, in passing, and not from you. It was by the door on Saturday. Neither of you had to be weird about it.',
      },
      {
        emoji: '🎪',
        title: 'The thing you needed once',
        scene: 'You need a gazebo for one afternoon in July.',
        without:
          'You buy a gazebo. It lives in the loft for the rest of its natural life, alongside the wallpaper steamer and the fondue set.',
        with: 'Three people you know own one and are not using it in July. You ask one of them, because asking is now a tap rather than a favour.',
      },
    ],
    connections: [
      {
        id: 'contacts',
        because:
          "It already knows whose it is, so when it comes back you don't have to remember it was ever gone.",
      },
      {
        id: 'remindius',
        because:
          'The asking still happens. It just stops being you who does the asking.',
      },
      {
        id: 'assetus',
        because:
          'Things you own can go out and come home again without you running a lending library in your head.',
      },
    ],
    saves: {
      time: 'The four drafts of the text you never sent',
      money: "The second screwdriver. And the gazebo. And whatever's next.",
    },
    photo: {
      src: yardiusPhoto,
      alt: 'Someone kneeling on a wooden floor, driving a screw with a cordless drill',
    },
    seoTitle: 'Borrow & lend — stop buying what your friends already own',
    seoDescription:
      "Lend things without losing them and borrow without the awkwardness. Sneat App remembers who has what, and does the gentle asking so you don't have to.",
  },
  {
    id: 'remindius',
    slug: 'who-is-doing-it',
    name: 'Sneat Reminders',
    plain: "Who's actually doing it",
    emoji: '🔔',
    // Reminders ship inside Calendar. What is still coming is a reminder that
    // belongs to someone else and notices when it is done.
    status: 'building',
    lead: 'A reminder that knows whose job it is — so being the one who nags stops being your personality.',
    problem:
      "A notification tells you. It doesn't tell them. So you end up doing the telling, every time, and the telling is the part that everyone in the house quietly resents — including you.",
    stories: [
      {
        emoji: '🗑️',
        title: 'The bins',
        scene:
          'It is the same night every week. It has been the same night for years.',
        without:
          "You remember at 10pm. You mention it. It sounds like nagging, because at 10pm everything sounds like nagging. Now it's a whole thing.",
        with: "It's not your reminder — it's theirs. It went to them, at a reasonable hour, and it noticed when it got done. You found out it was handled by not having to think about it.",
      },
    ],
    connections: [
      {
        id: 'calendar',
        because:
          'The calendar owns when. This owns who — and whether it actually happened.',
      },
      {
        id: 'contacts',
        because:
          "A reminder can belong to somebody other than you. That's the whole point.",
      },
      {
        id: 'yardius',
        because:
          'Your drill comes home without you ever having to ask for your drill back.',
      },
    ],
    saves: {
      time: 'The nagging. Both doing it and being the one who has to.',
    },
    photo: {
      src: remindiusPhoto,
      alt: 'An orange sticky note reading “DO NOT FORGET!” on a fridge door, next to a fridge magnet',
    },
    seoTitle: 'Reminders that know whose job it is — not just yours',
    seoDescription:
      'A reminder with a person attached: it goes to whoever is responsible, notices when it is done, and nudges gently. Stop being the one who has to keep asking.',
  },
  {
    id: 'debtus',
    slug: 'who-owes-who',
    name: 'Sneat Debts',
    plain: 'Who owes who',
    emoji: '🤝',
    status: 'live',
    lead: 'The fourteen quid nobody is ever going to mention again. Counted quietly, so it stops being weird.',
    problem:
      "Somebody got the round. Somebody else got the taxi. Somebody paid for the whole thing and said don't worry about it, and meant it, mostly. None of it is worth a conversation — which is exactly why it never gets one, and why it quietly accumulates.",
    stories: [
      {
        emoji: '🎟️',
        title: 'The tickets',
        scene:
          'You put four tickets on your card in February. The gig is in June.',
        without:
          "By June nobody remembers what they cost, including you. You'd have to look it up, work out the split, and then ask three adults for money. You don't. You eat it.",
        with: "It was recorded the moment it happened, because you were already doing the thing that recorded it. In June it's just there — no maths, no asking, no eating it.",
      },
    ],
    connections: [
      {
        id: 'contacts',
        because:
          "It's about the person, not the number. It sits with them, and follows them.",
      },
      {
        id: 'calendar',
        because:
          '"Sorted by Friday" turns into an actual Friday rather than a good intention.',
      },
      {
        id: 'eventius',
        because:
          'Whoever paid for the thing gets paid back for the thing, without anyone having to run the spreadsheet.',
      },
    ],
    saves: {
      time: 'The mental arithmetic you do at the table and then pretend you were not doing',
      money: 'The rounds you quietly ate rather than mention',
    },
    photo: {
      src: debtusPhoto,
      alt: 'Three friends at a cafe table taking the card machine from a waiter after a meal',
    },
    seoTitle: 'Who owes who — money between friends, without the awkward bit',
    seoDescription:
      'IOUs between real people, tracked quietly from things you were already doing. No spreadsheet, no chasing, no eating the cost because asking felt worse.',
  },
  {
    id: 'eventius',
    slug: 'getting-people-together',
    name: 'Sneat Events',
    plain: 'Getting people together',
    emoji: '🎉',
    status: 'live',
    lead: 'The bit that puts people off having people over is never the having people over.',
    problem:
      "The gathering is the easy part. It's the forty messages beforehand — who's coming, who's bringing what, who's allergic, who never replied — spread across a group chat that scrolls the answer away ten minutes after you get it.",
    stories: [
      {
        emoji: '🥘',
        title: 'Who is bringing the thing',
        scene:
          'Eleven people. One kitchen. Four of them said they would bring pudding.',
        without:
          'The group chat has the answer somewhere in it. You scroll up. You give up. You buy a pudding, and so does everyone else.',
        with: "There's one list, it's the same list everyone else is looking at, and it hasn't scrolled anywhere. Four puddings became one pudding and three other things.",
      },
    ],
    connections: [
      {
        id: 'calendar',
        because:
          "A gathering is a date before it's anything else. Agree the day once; it's already in everyone's week.",
      },
      {
        id: 'contacts',
        because:
          'The guests are people you already know — so you invite them, not their phone numbers.',
      },
      {
        id: 'debtus',
        because:
          'Whoever fronted the money stops being out of pocket without ever having to mention it.',
      },
      {
        id: 'listus',
        because:
          'Who is bringing what is a list. It should behave like one, not like a chat.',
      },
    ],
    saves: {
      time: 'The forty messages. And the scrolling back up to find the answer you already got',
      money: 'The three extra puddings',
    },
    photo: {
      src: eventiusPhoto,
      alt: 'Two people finishing setting a long wooden table by candlelight before guests arrive',
    },
    seoTitle: 'Getting people together — without the forty-message group chat',
    seoDescription:
      "Who's coming, who's bringing what, who paid for it. One place that doesn't scroll away, so having people over stops being a project.",
  },
  {
    id: 'listus',
    slug: 'shared-lists',
    name: 'Sneat Lists',
    plain: 'Shared lists',
    emoji: '✅',
    status: 'live',
    lead: 'The milk you both bought, because neither of you knew the other one was at the shop.',
    problem:
      "A list on your phone is a list you have. A list on the fridge is a list you can't see from the shop. The only list that works is the one you're both looking at — and that has never been the one you have.",
    stories: [
      {
        emoji: '🥛',
        title: 'Four litres of milk',
        scene: 'You are at the shop. So, it turns out, is your partner.',
        without:
          'Two of you buy milk. Nobody buys the thing you actually needed, because it was on the other list.',
        with: "It's one list. It ticked itself off in their hand while you were standing in the aisle. You bought the thing nobody else was buying.",
      },
    ],
    connections: [
      {
        id: 'calendar',
        because:
          "A task with a day on it is just a thing happening on a day. It doesn't need to live somewhere separate.",
      },
      {
        id: 'contacts',
        because:
          'A list item can belong to someone. Then it stops being a list and starts being handled.',
      },
      {
        id: 'eventius',
        because: 'Who brings what is the oldest shared list there is.',
      },
    ],
    saves: {
      time: 'The "are you at the shop?" call',
      money: 'The second four-pint',
    },
    photo: {
      src: listusPhoto,
      alt: 'A handwritten shopping list on a notepad on a wooden table, starting with milk',
    },
    seoTitle: 'Shared lists — the one you are both actually looking at',
    seoDescription:
      "Groceries, chores, packing, who-brings-what. Lists that update in each other's hands, so you stop buying the milk twice.",
  },
  {
    id: 'assetus',
    slug: 'everything-you-own',
    name: 'Sneat Assets',
    plain: 'Everything you own',
    emoji: '📦',
    status: 'live',
    lead: 'The washing machine has a warranty. It expires. You will find out which way round those two facts are at the worst possible moment.',
    problem:
      'You own hundreds of things. Each one has a receipt, a warranty, a service interval, a value and an ending — and all of that lives in a drawer, an inbox, or nowhere. Right up until you need it, which is always the day it breaks.',
    stories: [
      {
        emoji: '🧺',
        title: 'The washing machine',
        scene: 'It dies on a Sunday. It was always going to be a Sunday.',
        without:
          'Was it still under warranty? You genuinely cannot say. Finding out means the drawer, then the inbox, then giving up and paying someone.',
        with: 'You knew in ten seconds, because the receipt has been attached to the machine since the day it arrived. It was under warranty. It cost nothing.',
      },
    ],
    connections: [
      {
        id: 'calendar',
        because:
          'Things you own have dates — services, warranties, renewals. They arrive before the thing breaks, not after.',
      },
      {
        id: 'yardius',
        because:
          "Something you own can be at somebody else's house without becoming lost.",
      },
      {
        id: 'contacts',
        because:
          "Everything has somebody whose it is — which matters most in the households where that's genuinely a question.",
      },
    ],
    saves: {
      time: 'The drawer. The inbox. The giving up',
      money:
        'The repairs you paid for while still under a warranty you could not find',
    },
    photo: {
      src: assetusPhoto,
      alt: 'A cluttered home garage: hand tools on the wall, a moped, a workbench and years of accumulated stuff',
    },
    seoTitle:
      'Everything you own — with its receipts, warranties and dates attached',
    seoDescription:
      'Your things, and everything true about them: what it cost, when it was serviced, when the warranty runs out, who has it now. Findable on the Sunday it breaks.',
  },
  {
    id: 'documentus',
    slug: 'where-the-paperwork-is',
    name: 'Sneat Documents',
    plain: 'Where the paperwork is',
    emoji: '📄',
    status: 'live',
    lead: 'The passport is in a drawer. Which drawer is a matter of some debate.',
    problem:
      "Every important piece of paper you own is in one of four places: a drawer, an inbox, a folder called 'scans', or gone. You find out which one on the morning you need it — which is reliably the morning you have the least time to look.",
    stories: [
      {
        emoji: '🛂',
        title: 'The passport',
        scene: "You fly on Saturday. It's Thursday night.",
        without:
          'You turn out the drawer, then the other drawer, then the box of cables. You find it. You also find a passport that expired in 2019 and the warranty for a toaster you no longer own.',
        with: "You knew where it was without standing up. You'd also been told in March that it expires this year, back when that was a small piece of admin rather than a crisis.",
      },
      {
        emoji: '🏠',
        title: 'The form that wants another form',
        scene:
          'The letting agent needs photo ID, proof of address and three months of statements. By Friday.',
        without:
          "Two logins you've forgotten, three inboxes, and in the end a photograph of a screen because the scanner is out of ink.",
        with: 'They were each already attached to the thing they belong to. The hard part was choosing which ones to send.',
      },
    ],
    connections: [
      {
        id: 'assetus',
        because:
          'A document is nearly always about a thing you own — so it lives with the thing, not in a folder called scans.',
      },
      {
        id: 'calendar',
        because:
          'Passports and policies expire. You hear about it in March, not at the airport.',
      },
      {
        id: 'contacts',
        because:
          "Whose licence, whose policy, whose birth certificate — that's a fact about a person, and it should sit with them.",
      },
    ],
    saves: {
      time: 'The turning-out-the-drawer half hour, always at the worst possible moment',
      money: 'The express fee you paid because you found out late',
    },
    photo: {
      src: documentusPhoto,
      alt: 'A clipboard of printed forms with a Home Insurance Policy page on top, beside a laptop, a pen and a small plant on a pale wooden table',
    },
    seoTitle: 'Where the paperwork is — passports, policies and the drawer',
    seoDescription:
      'Passports, warranties, policies and leases, attached to the thing and the person they belong to — and telling you before they expire, not after.',
  },
  {
    id: 'budgetus',
    slug: 'where-the-money-goes',
    name: 'Sneat Budget',
    plain: 'Where the money goes',
    emoji: '💷',
    status: 'live',
    lead: 'Your budget should fill itself in from things you were already doing — not turn into a second job.',
    problem:
      "Every budgeting app asks you to become a different person: someone who logs a coffee. You are not that person. Almost nobody is that person for longer than three weeks, and the app knows it — that's why it keeps sending you notifications.",
    stories: [
      {
        emoji: '📉',
        title: 'The budget you kept for three weeks',
        scene: 'You started in January. You were thorough. It was going well.',
        without:
          "By February you're behind, and being behind is worse than never starting — so you stop. The app stays on your phone as a small monthly reminder that you're bad at this. You're not bad at this. It asked you to do data entry.",
        with: "It filled itself in from things you were doing anyway: the round you got, the renewal that landed, the shop you did. You didn't log anything. It's just true.",
      },
      {
        emoji: '😬',
        title: 'The expensive month',
        scene:
          'March has a birthday, a car renewal, an MOT and a wedding in it.',
        without: 'You find this out in March.',
        with: 'You could see March coming from January — because everything in it already had a date on it.',
      },
    ],
    connections: [
      {
        id: 'debtus',
        because:
          "The round you got is already in there. You didn't tell it, and you were never going to.",
      },
      {
        id: 'assetus',
        because:
          "The renewal you're quietly dreading gets counted before it lands, not after.",
      },
      {
        id: 'calendar',
        because:
          'You can see the expensive month coming while you can still do something about it.',
      },
    ],
    saves: {
      time: 'The data entry that made you quit the last one',
      money: "The month you didn't see coming",
    },
    photo: {
      src: budgetusPhoto,
      alt: 'A coffee cup, a paper receipt, folded glasses and pencils on a dark wooden table beside a closed laptop',
    },
    seoTitle: 'Where the money goes — a budget that fills itself in',
    seoDescription:
      'Budgeting without logging every coffee. It fills itself in from things you were already doing, and shows the expensive month while you can still act.',
  },
  {
    id: 'sizeus',
    slug: 'everyones-sizes',
    name: 'Sneat Sizes',
    plain: "Everyone's sizes",
    emoji: '📏',
    status: 'live',
    lead: "Your niece's shoe size, your dad's jumper size, and the width of the alcove you've nearly bought a bookcase for twice.",
    problem:
      "Sizes live in other people's heads, and in rooms you're not currently standing in. So every present starts with a text asking a question you've asked before, and every furniture shop ends with you going home to measure.",
    stories: [
      {
        emoji: '🎁',
        title: 'The present that fits',
        scene:
          'Your niece is seven. She was five the last time you bought her anything.',
        without:
          "You guess. You guess big, because big is the recoverable mistake. She gets a jumper she'll grow into next year, and everyone is very kind about it.",
        with: "You knew her size, because it's a fact about her that's been quietly kept up to date. It fit. That's the entire story — which is rather the point.",
      },
      {
        emoji: '📐',
        title: 'The alcove',
        scene:
          "There's a bookcase in the shop. There's an alcove at home. One of them is 78cm and you're not sure which.",
        without:
          'You go home to measure. You do not go back to the shop. The alcove is still empty, eighteen months later.',
        with: "You checked while standing in the shop, because you measured it once, years ago, and it's still true.",
      },
    ],
    connections: [
      {
        id: 'contacts',
        because:
          'A size is a fact about a person. It sits with them, and it grows up with them.',
      },
      {
        id: 'calendar',
        because:
          'Birthdays arrive with a size already attached, at a point where you can still do something with it.',
      },
      {
        id: 'assetus',
        because:
          "The dimensions of a room and the thing you're trying to fit into it are the same problem, so they live together.",
      },
    ],
    saves: {
      time: 'The text asking what size they are. Again.',
      money: "The returns, and the bookcase that didn't fit",
    },
    photo: {
      src: sizeusPhoto,
      alt: 'A tape measure unrolled on an orange-toned wooden table, showing its centimetre markings',
    },
    seoTitle: "Everyone's sizes — and the alcove you keep meaning to measure",
    seoDescription:
      'Shoe and clothing sizes for the people you buy for, and the dimensions of your own rooms. Kept up to date, so presents fit and the bookcase does too.',
  },
  {
    id: 'trackus',
    slug: 'anything-worth-watching',
    name: 'Sneat Trackers',
    plain: 'Anything worth watching',
    emoji: '📈',
    status: 'live',
    lead: 'The meter reading, the mileage, the thing you swore you would keep an eye on for a fortnight and then did not.',
    problem:
      "Watching anything over time needs a number written down at intervals. That's the whole job — and it's exactly the job nobody keeps doing past week three, which is why the energy company's estimate is always wrong in a direction that suits the energy company.",
    stories: [
      {
        emoji: '🔌',
        title: 'The estimated bill',
        scene:
          'They have estimated your usage again. Generously. For themselves.',
        without:
          "To argue you'd need readings. You have one photo of the meter, somewhere inside a camera roll of forty thousand photos.",
        with: "You have a year of readings, because taking one takes four seconds and it remembered to ask. The estimate got corrected, and it didn't take an afternoon.",
      },
      {
        emoji: '🚗',
        title: 'The mileage',
        scene:
          'The car has a service interval and an insurance quote, and both of them care how far you drive.',
        without:
          'You guess. You guess wrong, in the direction that costs money.',
        with: "It's simply known — and it's attached to the car, not to a note on your phone called 'car'.",
      },
    ],
    connections: [
      {
        id: 'assetus',
        because:
          "A reading belongs to the thing it's about — the car, the meter, the boiler — not to a notes app you'll reinstall one day.",
      },
      {
        id: 'budgetus',
        because:
          'A number going up is a cost long before it becomes a bill. You get to see it while it still matters.',
      },
      {
        id: 'calendar',
        because:
          'It asks when it should, rather than when you finally remember — which is what makes the habit survive past week three.',
      },
    ],
    saves: {
      time: 'The four-second job you were never going to keep doing',
      money: 'The estimate that was always wrong in their favour',
    },
    photo: {
      src: trackusPhoto,
      alt: 'A close-up of a vintage car dashboard: an analogue speedometer with a mechanical odometer window beside a smaller gauge',
    },
    seoTitle:
      'Anything worth watching — meters, mileage and the numbers you meant to keep',
    seoDescription:
      "Meter readings, mileage, and the other numbers you meant to keep. Attached to the thing they're about, and asked for at the right moment.",
  },
];

export const byId = (id: string): Extension | undefined =>
  extensions.find((e) => e.id === id);

export const foundational = extensions.filter((e) => e.foundational);

/**
 * Everything that isn't the spine, **things you can actually open first**.
 * Sorting by status rather than trusting array order means a `planned` module
 * can never lead a grid of things a visitor is being invited to try.
 */
const STATUS_RANK: Record<ExtensionStatus, number> = {
  live: 0,
  building: 1,
  planned: 2,
};
export const everyday = extensions
  .filter((e) => !e.foundational)
  .sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status]);

export const liveExtensions = extensions.filter((e) => e.status === 'live');
export const unbuiltExtensions = extensions.filter((e) => e.status !== 'live');

/**
 * Counts for prose, spelled out ("eight of the ten" reads better than "8 of
 * the 10"). Derived, never typed by hand: the copy said "six of the eight"
 * for about an hour after two modules were added, which is precisely the kind
 * of quiet lie the status mechanism exists to prevent.
 */
const WORDS = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
];
export const numberWord = (n: number): string => WORDS[n] ?? String(n);

export const counts = {
  total: extensions.length,
  live: liveExtensions.length,
  unbuilt: unbuiltExtensions.length,
  totalWord: numberWord(extensions.length),
  liveWord: numberWord(liveExtensions.length),
  unbuiltWord: numberWord(unbuiltExtensions.length),
};
