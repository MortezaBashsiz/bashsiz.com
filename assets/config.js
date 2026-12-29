// ─────────────────────────────────────────────────────────────
//  Site configuration — edit this file to personalise the site.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  name: "Morteza Bashsiz",

  // GitHub username — repos are fetched live from the GitHub API.
  github: "MortezaBashsiz",

  // YouTube channel URL.
  youtube: "https://www.youtube.com/@MortezaBashsiz",

  // Optional: public contact email. Leave "" to hide the Contact link.
  email: "",

  // Blog posts, newest first. Shown on the home page and the Blog page.
  // To add one: copy an existing post in blog/, edit it, and add an entry here.
  posts: [
    {
      url: "blog/a-future-that-no-longer-belongs-to-us.html",
      title: "A Future That No Longer Belongs to Us",
      date: "2026-12-29",
      description: "How much of our independence will we give up, one click at a time, for the convenience of AI?",
      fa: {"title": "آینده‌ای که دیگر متعلق به ما نیست", "description": "هر بار که برای راحتی بیشتر روی «Accept» کلیک می‌کنیم، چقدر از اختیارمون رو به هوش مصنوعی می‌سپریم؟"},
    },
    {
      url: "blog/we-love-collecting-things-we-never-use.html",
      title: "We Love Collecting Things We Never Use!",
      date: "2026-12-18",
      description: "Unread books, unwatched courses, and channels we never open: why we hoard information instead of learning from it.",
      fa: {"title": "ما عاشق جمع کردن چیزهایی هستیم که هیچ‌وقت استفاده نمی‌کنیم!", "description": "کتاب‌های نخوانده، دوره‌های ندیده و کانال‌هایی که هیچ‌وقت سراغشان نمی‌رویم: چرا به جای یادگیری، اطلاعات انبار می‌کنیم؟"},
    },
    {
      url: "blog/when-our-tools-stop-working.html",
      title: "When Our Tools Stop Working, Do We Stop Working Too?",
      date: "2026-12-10",
      description: "The recent HCP Terraform incident is a good reminder to look at the hidden dependencies in our infrastructure and DevOps tooling.",
      fa: {"title": "وقتی ابزارها از کار می‌افتند، ما هم از کار می‌افتیم؟", "description": "اتفاقی که اخیراً برای HCP Terraform افتاد، بهانه خوبی است تا به وابستگی‌های پنهان‌مون در دنیای زیرساخت و DevOps فکر کنیم."},
    },
    {
      url: "blog/everyone-is-writing-code.html",
      title: "Everyone Is Writing Code, But Who's Still Contributing?",
      date: "2026-11-23",
      description: "When building from scratch with AI becomes easier than contributing, what happens to collaboration in open source?",
      fa: {"title": "همه دارن کد می‌زنن، ولی کی داره مشارکت می‌کنه؟", "description": "وقتی ساختن یه پروژه از صفر با هوش مصنوعی از مشارکت توی پروژه‌های دیگران آسون‌تر می‌شه، چه بلایی سر همکاری توی Open Source میاد؟"},
    },
    {
      url: "blog/when-ai-thinks-for-us.html",
      title: "When AI Thinks for Us: Are We Making Our Brains Lazy?",
      date: "2026-11-22",
      description: "Cognitive offloading, the illusion of learning, and how to use AI without outsourcing your ability to think.",
      fa: {"title": "وقتی هوش مصنوعی به‌جامون فکر می‌کنه، ذهنمون تنبل می‌شه؟", "description": "اگر امروز با کمک AI یه باگ رو حل کنیم، فردا بدون کمکش می‌تونیم توضیح بدیم مشکل از کجا بود؟"},
    },
    {
      url: "blog/how-we-scan-our-infrastructure-for-cves.html",
      title: "How We Scan Our Entire Infrastructure for CVEs",
      date: "2026-11-21",
      description: "A unified vulnerability monitoring system across Kubernetes, VMs, and containers — Trivy, CISA KEV, Prometheus, and actionable alerts.",
      fa: {"title": "چطور آسیب‌پذیری‌های کل زیرساختمون رو پیدا می‌کنیم؟", "description": "چطور با Trivy و Prometheus کلاسترهای Kubernetes، ماشین‌های مجازی و کانتینرهامون رو اسکن و مانیتور می‌کنیم؟"},
    },
    {
      url: "blog/bulshittropy.html",
      title: "Bulshittropy",
      date: "2026-11-13",
      description: "On the drift toward absurdity and the erosion of authenticity — why meaning, like order, needs energy to survive.",
      fa: {"title": "بول‌شیتروپی", "description": "چرا هرچی محتوا بیشتر می‌شه، پیدا کردن چیزهایی که واقعاً ارزش خوندن دارن سخت‌تر می‌شه؟"},
    },
    {
      url: "blog/ai-behind-a-human-face.html",
      title: "Don't Reply to a Human Face When an AI Is Behind the Conversation",
      date: "2026-11-13",
      description: "The growing problem of AI impersonating human communication — and why transparency should be the minimum standard.",
      fa: {"title": "وقتی هوش مصنوعی پشت یه پروفایل واقعی جواب می‌ده", "description": "اگه یه پیام خودکار به اسم یه آدم واقعی فرستاده بشه، حق داریم بدونیم داریم با کی حرف می‌زنیم."},
    },
    {
      url: "blog/how-long-should-you-stay-at-a-company.html",
      title: "How Long Should You Stay at a Company?",
      date: "2026-11-13",
      description: "Why we stay, what makes an organization a good place to work, and a simple answer: stay as long as you feel good being there.",
      fa: {"title": "چقدر باید توی یه شرکت بمونیم؟", "description": "چرا توی یه شرکت می‌مونیم، چه چیزی موندن رو ارزشمند می‌کنه و کی باید به رفتن فکر کنیم؟"},
    },
    {
      url: "blog/the-right-to-make-mistakes.html",
      title: "The Right to Make Mistakes",
      date: "2026-11-13",
      description: "Owning your mistakes, supporting others through theirs, and why an expensive mistake gets more expensive when nobody learns from it.",
      fa: {"title": "حق اشتباه کردن", "description": "وقتی خودمون یا یکی از همکارامون اشتباه می‌کنه، چطور اوضاع رو درست کنیم و ازش یاد بگیریم؟"},
    },
    {
      url: "blog/the-10-20-70-rule.html",
      title: "Choosing the Right Tool: The 10/20/70 Rule",
      date: "2026-11-13",
      description: "Knowing tools, choosing the right one, and using it well — a simple ratio for getting things done, with examples from Linux and everyday life.",
      fa: {"title": "چطور ابزار مناسب رو انتخاب کنیم؟ قاعدهٔ ۱۰، ۲۰ و ۷۰", "description": "از پاستا خوردن تا کار با لینوکس، شناخت ابزار، انتخابش و بلد بودن کار باهاش چه فرقی دارن؟"},
    },
  ],

  // Videos shown on the home page and the Videos page.
  // `id` is the part after "watch?v=" in a YouTube URL.
  videos: [
    // { id: "dQw4w9WgXcQ", title: "My first video", date: "2026-01-01" },
  ],
};
