/* ============================================================
 EDIT THIS FILE TO CHANGE THE CALENDAR
 ------------------------------------------------------------
 NOTES = your doors (about one a week). Add a new date to add a door.
 TASKS = the daily task on the Today tab.
 Each entry is keyed by its date "MM-DD".
   text:   the note. Write it between the ` ` marks. Line breaks are kept.
   title:  optional, only for special days (shows instead of the date).
   photos: optional, files you uploaded to the photos/ folder,
           e.g. ["photos/1222.jpg"]. Use names with no spaces.
   q:      optional question for him.
   c:      optional small challenge (he can tick it off).
 Keep the commas and brackets as they are.
============================================================ */

const SIGN = "";            // sign-off under each note, e.g. "Love, Sandra" ("" = none)
const OWNER_NAME = "Sandra"; // used on check-ins he shares with you

const NOTES = {
  "12-15": {
    text: `Hi!

Since we've been watching all those advent calendar videos on YouTube, I thought you might enjoy one of your own, a digital one. (I figured you wouldn't want physical gifts, so... this one lives up in the cloud forever 😌)

Here's how it works:

• Every night, check in on the Today tab and tell me how it went.
• Each day there's a small task to try. The Toolkit is there for when cravings hit.
• About once a week, a new door opens here with a note or a story from me, and sometimes a photo. No peeking, future doors stay locked.
• Your progress tracks your sober days, pledge streak, how each day went, your cravings over time and your common triggers.

See you tomorrow, behind door number two.`,
    q: "What's the first thing you want to do when we're together again?",
    c: "Send me a photo of whatever's outside your window right now.",
  },
  "12-16": {
    photos: ["photos/1216-1.jpg", "photos/1216-2.png"],
    text: `I remember when I started quitting alcohol. It was in 2023, when I joined UCSD's recovery group. I realized that there are other people suffering from all kinds of addiction, and that we can go through it together. I went every week, and that was when my life started to get back on track. I learned the "skills" from the meetings and was able to use them when I quit vaping this year.

I'm here to tell you that it's possible, and that you are not doing this by yourself. If you want, we can look through the meetings available around you. I don't know what you'd prefer, but once I joined the group, I had someone else to hold me accountable. More importantly, someone who was also going through it.

Think about a year from now. What's the ideal life you'd want? ✊`,
  },
  "12-22": {
    text: `Your note for December 22 goes here.`,
  },
  "12-29": {
    text: `Your note for December 29 goes here.`,
  },
  "01-05": {
    text: `Your note for January 5 goes here.`,
  },
  "01-10": {
    text: `Your note for January 10 goes here.`,
  },
};

/* Daily tasks on the Today tab (one per date). Edit or add any day. */
const TASKS = {
  "12-25": {
    title: "Merry Christmas",
    text: `Merry Christmas! Today the whole task is simple: get through today.`,
    c: "Text me when you wake up and before you go to sleep.",
  },
  "12-31": {
    title: "New Year's Eve",
    text: `New Year's Eve can be a hard night. Let's have a plan.`,
    c: "Plan your midnight: where you'll be, what you'll drink instead, and who you'll text at 12.",
  },
  "12-17": {
    text: `Today's task: your why.

When it gets hard, it helps to remember why you started.`,
    c: "Open the Toolkit tab and add three reasons to \"My why.\"",
  },
  "12-18": {
    text: `HALT is one of the first skills I learned: Hungry, Angry, Lonely, Tired. A lot of cravings are really one of these in disguise.`,
    c: "Every time you feel off today, ask yourself: am I hungry, angry, lonely or tired? Fix that one first.",
  },
  "12-19": {
    text: `Build your SOS kit.

The moment a craving hits is the worst time to figure out what helps. So let's decide now.`,
    c: "Add three coping moves that actually work for you in the Toolkit.",
  },
  "12-20": {
    text: `Notice the small wins.`,
    q: "What's one thing that's already a little better since you stopped? Sleep, mornings, money, anything.",
  },
  "12-21": {
    text: `One week of doors! Seven days closer.`,
    c: "Spend a little of the money you've saved on something just for you, and send me a photo of it.",
  },
  "12-23": {
    text: `The holidays can be the hardest part. Having a plan before you walk in makes it so much easier.`,
    c: "Make a party plan: what you'll drink instead, who you can text, and when you'll leave.",
  },
  "12-24": {
    title: "Christmas Eve",
    text: `It's Christmas Eve!`,
    q: "Want to watch the same Christmas movie tonight at the same time? Your pick.",
    c: "Pick something special to drink tonight: hot chocolate, a mocktail, sparkling cider. Send me a photo of it.",
  },
  "12-26": {
    text: `You made it through Christmas. That's huge.`,
    q: "What was the hardest moment, and what got you through it?",
  },
  "12-27": {
    text: `Find your people.

The group is what got me through. You don't have to go yet. Just look.`,
    c: "Look up one recovery meeting near you or online, and save it.",
  },
  "12-28": {
    text: `Play the tape forward.

When a drink sounds good, keep the movie running past the first sip: the rest of the night, tomorrow morning, how you'd feel.`,
    c: "Next time a craving shows up, play the tape forward, then tell me what you saw.",
  },
  "12-30": {
    text: `Last few days of the year. Let's look back.`,
    q: "What's one thing you learned about yourself this year?",
  },
  "01-01": {
    title: "Happy New Year",
    text: `New year, clear head.`,
    q: "What are three things you want for yourself this year?",
  },
  "01-02": {
    text: `Moving helps. Even a little takes the edge off a craving.`,
    c: "Go for a 15-minute walk and send me one photo from it.",
  },
  "01-03": {
    text: `Gratitude is a recovery skill too.`,
    c: "Write down five things you're grateful for today. Send me your favorite one.",
  },
  "01-04": {
    text: `Coupon, valid when we're together:

A sober date night that I plan, start to finish.

Screenshot this door to redeem it.`,
  },
  "01-06": {
    text: `Real talk today.`,
    q: "What's one thing you're proud of yourself for lately? Big or small.",
  },
  "01-07": {
    text: `You don't have to do this alone, and not just with me.`,
    c: "Text one person who supports you, just to say hi.",
  },
  "01-08": {
    text: `Look how far you've come.`,
    c: "Screenshot your day counter in the Today tab and send it to me.",
  },
  "01-09": {
    text: `Coupon, valid when we're together:

One long hug, no time limit.

Screenshot this door to redeem it.`,
  },
};


/* Weekly look. Change name or sub (subtitle) if you like; leave the rest. */
const WEEKS = [
  {cls:"cozy",  name:"Week one: snowed in",    sub:"Warm socks, warm words.",         stamp:"Snowed in", from:"2026-12-15", to:"2026-12-21", c:["#f7efe2","#3b1a14","#b8322a"]},
  {cls:"starry",name:"Week two: same sky",     sub:"Whenever you miss me, look up at the moon. I'll be looking at it too.",      stamp:"Same sky",  from:"2026-12-22", to:"2026-12-28", c:["#0b1430","#f3f1ff","#ff8fbf"]},
  {cls:"pixel", name:"Week three: level up",   sub:"New year unlocked. Press start.", stamp:"Level up",  from:"2026-12-29", to:"2027-01-04", c:["#12333a","#c9fff1","#ff5fa2"]},
  {cls:"ticket",name:"Week four: now boarding",sub:"Final call. Destination: you.",    stamp:"Boarded",   from:"2027-01-05", to:"2027-01-10", c:["#fff4ea","#3a1240","#c2405a"]}
];


