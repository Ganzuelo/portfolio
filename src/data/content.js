/* Every word on the site lives here. */
export const SITE={
 title:'Joshua Hook | Product owner, designer and developer in Florida',
 desc:'Josh Hook went from the help desk to product, and builds software along the way. Work history, ZPLN Labs, Formasaur and a homelab.',
 hello:'Hey, I’m Josh.',
 intro:'I started out building sites for my gaming guilds, then worked my way from the help desk to product. Now I design software and build it, too.',
 open:'Open to product owner and product builder roles',/* leave empty to hide it */
 mail:'contact@joshuahook.me',
 linkedin:'https://www.linkedin.com/in/jhook84/',
 github:'https://github.com/Ganzuelo'
};

/* The things on the desk. k is both the doodle and the section it opens. */
export const DESK=[
 {k:'phone',to:'work',n:'Work history'},
 {k:'monitor',to:'portfolio',n:'Portfolio'},
 {k:'pad',to:'hobbies',n:'Hobbies'},
 {k:'mail',to:'hi',n:'Say hi'}
];

/* Newest first. where: only on the first job at each place. */
export const WORK={
 heading:'Work history',
 jobs:[
  {when:'2024 to 2027',role:'Product Management Analyst',where:'First American (ACI), appraisal software',
   lead:'I led the rebuild of the customer webstore, then built the thing.',
   more:'It moved from WordPress to Next.js and Stripe. I mapped the order and billing workflow with Operations, set the roadmap, built the storefront and wrote the integration that connects payments to the order system.'},
  {when:'2023 to 2024',role:'Associate Business Systems Analyst',where:'First American (ACI)',
   lead:'I got subscriptions to renew themselves.',
   more:'Operations used to review renewals by hand. I took auto-renewal from discovery to rollout, and added account features so customers could help themselves.'},
  {when:'2016 to 2023',role:'Software Support Analyst',where:'First American (ACI)',
   lead:'Seven years of hearing exactly what’s wrong with the software.',
   more:'I helped appraisers with desktop, web and mobile apps, tracked down the bugs and wrote the help docs. I also pitched the company’s first webstore. It launched in 2020.'},
  {when:'2013 to 2016',role:'Web designer and sysadmin',where:'Freelance',
   lead:'WordPress sites and hosting for local businesses and nonprofits.'},
  {when:'2002 to 2007',role:'CBRN specialist',where:'U.S. Army',
   lead:'Chemical, biological, radiological and nuclear defense.',
   more:'Served in Operation Iraqi Freedom II.'},
  {when:'Where it started',role:'The one who made the website',where:'Gaming guilds and clans',
   lead:'I learned to build websites because my guild needed one.',
   more:'I was already the kid tinkering with HTML, trying new software and noticing how it was designed. Then I started making community sites for the groups I played with. That led to WordPress work, and eventually to school.'}
 ],
 school:[['Network Systems Technology, A.S.','Daytona State College'],['UX Design Professional Certificate','Google, 2024']]
};

/* c: background. ink: text colour. */
export const PORTFOLIO=[
 {k:'brain',n:'ZPLN Labs',c:'#ff9fc6',ink:'#141214',lead:'My one-person creative studio.',
  more:'It’s where the weird Tuesday ideas end up: a bill tracker that never asks for your bank login, a cannabis journal, a desktop app for AI agents and a game about office pizza. Pronounced “Zeppelin.”',
  url:'https://www.zpln.io',go:'Visit ZPLN Labs'},
 {k:'dino',n:'Formasaur',c:'#6355e8',ink:'#ffffff',lead:'A form builder for when the answer is “It depends.”',
  more:'One checkbox can change the next nine pages. In Formasaur you decide when a question shows up and what counts as a valid answer, and the form changes as people fill it out.',
  url:'https://formasaur.io',go:'Visit Formasaur'}
];

export const HOBBIES={
 heading:'After hours',
 list:[
  {k:'rack',n:'The homelab',more:'Unraid, Docker and virtual machines, all running at home. When something breaks, I file the ticket and I close the ticket.',c:'#8fd3ff'},
  {k:'pad',n:'Games',more:'I play them, and now I’ve made one. In Pizza Party, an exhausted raccoon fights his boss over pizza.',c:'#ff7a55',url:'https://pizzaparty.fyi',go:'Play Pizza Party'},
  {k:'window',n:'Linux tinkering',more:'I couldn’t leave my desktop alone, so I wrote GNOME extensions for it. One opens my homelab. One tells me how much AI I have left.',c:'#7fdcb5',url:'https://github.com/Ganzuelo',go:'See them on GitHub'}
 ]
};
export const HI={heading:'Say hi.',lead:'Got an interesting problem, or a good game to recommend?'};
