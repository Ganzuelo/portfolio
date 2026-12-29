/* Every word on the site lives here. */
export const SITE={
 title:'Joshua Hook | Product Owner, Designer & Developer',
 desc:'Joshua Hook is a Florida-based product owner, designer and developer who builds subscription billing systems for desktop and SaaS products, independent apps and games.',
 hello:'Hey, I’m Josh.',
 intro:'I went from the help desk to product ownership. I build billing systems, apps, and the occasional game about office pizza.',
 open:'Open to product owner and product developer roles',/* leave empty to hide it */
 mail:'contact@joshuahook.me',
 linkedin:'https://www.linkedin.com/in/jhook84/',
 github:'https://github.com/Ganzuelo'
};

/* The things on the desk. k is both the doodle and the section it opens. */
export const DESK=[
 {k:'phone',to:'work',n:'Work history'},
 {k:'monitor',to:'portfolio',n:'Things I’ve built'},
 {k:'pad',to:'hobbies',n:'After hours'},
 {k:'mail',to:'hi',n:'Say hi'}
];

/* Newest first. where: only on the first job at each place. */
export const WORK={
 heading:'Work history',
 jobs:[
  {when:'2024 to 2027',role:'Product Management Analyst',where:'First American (ACI)',
   lead:'I set the roadmap for subscription billing and built the systems behind it.',
   more:'I led the move from WooCommerce to Stripe for B2B and B2C subscriptions across desktop and SaaS products. I worked with Engineering, Finance, Sales, and Operations to decide what to tackle first.',
   detail:'I designed the recurring billing workflow, built the storefront in Next.js, and connected payments to orders and software licenses. That gave customers access without waiting for someone to set up an account by hand.'},
  {when:'2023 to 2024',role:'Associate Business Systems Analyst',where:'First American (ACI)',
   lead:'I helped cut operational redundancies by 25% and the Scrum backlog by 81%.',
   more:'I worked with Sales and Support to find out where customers got stuck and which tasks slowed the team down.',
   detail:'I led the rollout of automatic subscription renewals. Operations no longer had to review each renewal by hand, and customers gained more control over their accounts.'},
  {when:'2016 to 2023',role:'Software Support Analyst',where:'First American (ACI)',
   lead:'I spent seven years on the other end of the support line.',
   more:'I helped real estate appraisers troubleshoot desktop, web, and mobile apps, investigated bugs, and wrote help guides. Those conversations with customers still shape how I approach product decisions.'},
  {when:'2013 to 2016',role:'Web Designer & Systems Administrator',where:'Freelance',
   lead:'I designed, built, and maintained websites for local businesses and nonprofits.',
   more:'I handled everything from WordPress design and development to hosting and server administration.'},
  {when:'2002 to 2007',role:'CBRN Specialist',where:'U.S. Army',
   lead:'I specialized in chemical, biological, radiological, and nuclear defense.',
   more:'I served in Operation Iraqi Freedom II.'}
 ],
 school:[['Network Systems Technology, A.S.','Daytona State College'],['UX Design Professional Certificate','Google, 2024']]
};

/* c: background. ink: text colour. */
export const PORTFOLIO=[
 {k:'store',n:'The Webstore',c:'#8fd3ff',ink:'#141214',lead:'I pitched a new store from the support desk. Years later, I led the rebuild.',
  more:'A customer renews on Friday. Can they still use their software on Monday?',
  url:'https://www.zpln.io/storefront',go:'Read the full case study',
  sections:[
   ['The challenge','WooCommerce tracked subscriptions, CyberSource took payments, and a third system issued licenses. A payment alone didn’t guarantee access.'],
   ['My role','I mapped the subscription lifecycle and designed how payments would trigger license updates.'],
   ['The solution','I built a service that turns a Stripe payment into one order, even if the notification arrives twice.'],
   ['The rollout','I proposed launching ahead of an accounting upgrade and built a Python tool to match accounts and preserve renewal dates.']
  ],
  impact:{heading:'The impact',teams:[
   ['Operations','Spent less time fixing orders and managing subscriptions.'],
   ['Sales and support','Spent less time sorting out subscription issues.'],
   ['Finance','Reconciled orders and prepared reports in less time.'],
   ['Development','Could update the store without maintaining WordPress.']
  ]}},
 {k:'brain',n:'ZPLN Labs',c:'#ff9fc6',ink:'#141214',lead:'My independent software studio.',
  more:'ZPLN Labs (pronounced “Zeppelin”) is where I try out ideas. So far I’ve built a bill tracker that never asks for your bank login, a cannabis journal, a desktop app for AI agents, and a game about office pizza.',
  url:'https://www.zpln.io',go:'Visit ZPLN Labs'},
 {k:'dino',n:'Formasaur',c:'#6355e8',ink:'#ffffff',lead:'A form builder for when the answer is “It depends.”',
  more:'I built Formasaur for forms where one checkbox can change the next nine pages. You decide which questions appear and what counts as a valid answer based on how someone fills out the form.',
  url:'https://formasaur.io',go:'Explore Formasaur'}
];

export const HOBBIES={
 heading:'After hours',
 list:[
  {k:'rack',n:'The homelab',more:'My Unraid server runs Docker containers, virtual machines, and a media server. When something breaks, I file the ticket and I close the ticket.',c:'#8fd3ff'},
  {k:'pad',n:'Games',more:'I play FPS games and lose track of time building things in Minecraft. In my own game, Pizza Party, an exhausted raccoon fights his boss over pizza.',c:'#ff7a55',url:'https://pizzaparty.fyi',go:'Play Pizza Party'},
  {k:'window',n:'Tinkering with tech',more:'I’ll install a whole operating system just to poke around. On Linux, I wrote a GNOME extension that opens my homelab.',c:'#7fdcb5',url:'https://github.com/Ganzuelo',go:'See them on GitHub'}
 ]
};
export const HI={heading:'Say hi.',lead:'Whether you’re looking for someone to join your team or just want to talk shop, my inbox is open.'};
