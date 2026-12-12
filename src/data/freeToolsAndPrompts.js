export const FREE_TOOLS = [
  {
    id: 'photo-resizer',
    slug: 'photo-resizer',
    name: 'Photo Resizer for Online Forms',
    shortName: 'Photo Resizer',
    badge: 'FREE',
    summary: 'SSC (20–50KB), Passport size ya custom KB me photo resize aur compress karein — seedha JPG download.',
    needsUpload: true,
  },
  {
    id: 'signature-resizer',
    slug: 'signature-resizer',
    name: 'Signature Resizer',
    shortName: 'Signature Resizer',
    badge: 'FREE',
    summary: 'Exam forms ke liye signature ko 10–20KB aur exact width/height px me turant set karein.',
    needsUpload: true,
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    name: 'Image Compressor',
    shortName: 'Image Compressor',
    badge: 'FREE',
    summary: 'Quality slider ya target KB se image ka size kam karein, live before/after preview ke saath.',
    needsUpload: true,
  },
  {
    id: 'image-to-pdf',
    slug: 'image-to-pdf',
    name: 'Image to PDF',
    shortName: 'Image to PDF',
    badge: 'FREE',
    summary: 'Multiple photos select karein, order upar-neeche set karein aur ek single PDF download karein.',
    needsUpload: true,
  },
  {
    id: 'resume-builder',
    slug: 'resume-builder',
    name: 'Resume Builder',
    shortName: 'Resume Builder',
    badge: 'FREE',
    summary: 'Clean single-column ATS-friendly navy resume — live preview dekhein aur 1-tap PDF download karein.',
    needsUpload: false,
  },
  {
    id: 'age-calculator',
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortName: 'Age Calculator',
    badge: 'FREE',
    summary: 'Govt exam forms ke liye exact age (years, months, days) aur next birthday countdown nikalein.',
    needsUpload: false,
  },
  {
    id: 'cgpa-calculator',
    slug: 'cgpa-calculator',
    name: 'Percentage / CGPA Calculator',
    shortName: 'CGPA Calculator',
    badge: 'FREE',
    summary: 'Marks se Percentage aur CGPA × 9.5 conversion dono taraf turant calculate karein.',
    needsUpload: false,
  },
  {
    id: 'prompt-library',
    slug: 'prompt-library',
    name: 'Prompt Library',
    shortName: 'Prompt Library',
    badge: 'FREE',
    summary: '24+ copy-paste AI prompts (Resume, Study, Instagram, Business, Coding) — ek tap me copy.',
    needsUpload: false,
  },
];

export const PROMPT_CATEGORIES = ['All', 'Resume', 'Study', 'Instagram', 'Business', 'Coding'];

export const PROMPTS = [
  // Resume (5)
  {
    id: 'res-1',
    category: 'Resume',
    title: 'Fresher ATS Resume Summary (Hinglish Input -> Pro English)',
    prompt:
      'Mera naam [Name] hai, maine [Degree/Branch] [Year] me complete ki hai aur mujhe [Skills: e.g. React, Excel, Python] aati hain. Mere liye 3-line ka crisp, ATS-friendly resume summary likho bina buzzwords ya fake claims ke.',
  },
  {
    id: 'res-2',
    category: 'Resume',
    title: 'Project Bullet Points with Impact',
    prompt:
      'Maine ek project banaya hai: [Project ka short description]. Iske liye 3 strong resume bullet points likho jo action verb se shuru hon aur clear outcome dikhayein.',
  },
  {
    id: 'res-3',
    category: 'Resume',
    title: 'Cold Email for Internship (India)',
    prompt:
      'Ek Indian startup founder ko [Role] internship ke liye 100-word ka polite, seedha cold email likho. Mera main skill [Skill] hai aur maine [Project Link] banaya hai. Subject line bhi do.',
  },
  {
    id: 'res-4',
    category: 'Resume',
    title: 'HR Interview "Tell Me About Yourself"',
    prompt:
      'Meri background [Course + City + Skills] hai. Mujhe 60-second ka natural "Tell me about yourself" answer likh kar do jo fresher interview me confident lage, ratta maara hua nahi.',
  },
  {
    id: 'res-5',
    category: 'Resume',
    title: 'ATS Keyword Gap Checker',
    prompt:
      'Neeche mera resume text hai aur uske baad job description hai. Batao kaunse important skills/keywords missing hain aur unhe honestly resume me kaise add karun:\n\nResume: [...]\nJD: [...]',
  },

  // Study (5)
  {
    id: 'stu-1',
    category: 'Study',
    title: 'Difficult Topic in Simple Hinglish',
    prompt:
      'Mujhe [Topic Name, e.g., Operating System Deadlock] bilkul simple Hinglish me samjhao jaise kisi 1st year student ko samjhate hain. Ek real-life Indian example bhi do aur 3 exam points batao.',
  },
  {
    id: 'stu-2',
    category: 'Study',
    title: '10-Question Practice Quiz from Notes',
    prompt:
      'Neeche mere notes hain. Inse 10 tricky MCQ questions banao (easy to hard) aur answers bilkul end me explanation ke saath do:\n\n[Paste Notes]',
  },
  {
    id: 'stu-3',
    category: 'Study',
    title: '7-Day Exam Revision Timetable',
    prompt:
      'Mere paas [Exam Name] ke liye sirf 7 din bache hain aur ye topics cover karne hain: [List Topics]. Mere liye realistic daily 5-hour study + revision plan banao jisme breaks aur mock test shamil hon.',
  },
  {
    id: 'stu-4',
    category: 'Study',
    title: '1-Page Quick Cheat Sheet',
    prompt:
      '[Chapter/Subject Name] ka ek 1-page revision cheat sheet banao: formulas, definitions, common mistakes aur 5 one-liner facts jo exam me puchhe jate hain.',
  },
  {
    id: 'stu-5',
    category: 'Study',
    title: 'PPT Slide Outline for College Seminar',
    prompt:
      'Mujhe [Topic] par 8-slide ki college presentation deni hai. Har slide ka title, 3 short bullet points aur ek visual idea batao jo Gamma ya Canva me use kar sakun.',
  },

  // Instagram (5)
  {
    id: 'ig-1',
    category: 'Instagram',
    title: '3-Second Scroll-Stopper Reel Hook',
    prompt:
      'Mera Reel topic hai: [Topic]. Indian college students aur freshers ke liye 5 alag-alag 3-second opening hooks likho Hinglish me jo bina clickbait ke curiosity jagayein.',
  },
  {
    id: 'ig-2',
    category: 'Instagram',
    title: '30-Second Stickman/Talking Reel Script',
    prompt:
      '[Topic] par 30-second ki fast-paced Hinglish Reel script likho: [0-3s Hook], [3-20s Main Value], [20-30s Practical Takeaway + Save CTA]. Short sentences rakho.',
  },
  {
    id: 'ig-3',
    category: 'Instagram',
    title: 'Carousel Post (7 Slides) Breakdown',
    prompt:
      '[Topic] par 7-slide Instagram Carousel likho. Slide 1 bold title, Slides 2-6 har slide par max 25 words crisp value, aur Slide 7 par Save & Share prompt.',
  },
  {
    id: 'ig-4',
    category: 'Instagram',
    title: 'Clean Bio for Creator / Freelancer',
    prompt:
      'Main [Niche, e.g., AI tools & student productivity] par content banata hoon. Mere liye 4 clean, non-cringe Instagram bio options likho (max 140 chars) with clear value proposition.',
  },
  {
    id: 'ig-5',
    category: 'Instagram',
    title: 'Caption + Niche Hashtags (No Spam)',
    prompt:
      'Is Reel topic [Topic] ke liye ek engaging 3-line Hinglish caption likho jo comments encourage kare, aur sirf 6 relevant niche hashtags do (no generic #viral spam).',
  },

  // Business (5)
  {
    id: 'biz-1',
    category: 'Business',
    title: 'Freelance Client Proposal (Short & Clear)',
    prompt:
      'Ek local/online client ko [Service, e.g., Website / Video Editing] ke liye 150-word ka clear proposal likho: problem, solution, timeline ([X] days), aur transparent pricing structure.',
  },
  {
    id: 'biz-2',
    category: 'Business',
    title: 'WhatsApp Follow-up Message (Polite)',
    prompt:
      'Maine 3 din pehle client ko quote bheja tha aur abhi reply nahi aaya. Ek polite, non-pushy WhatsApp follow-up message likho Hinglish/English mix me.',
  },
  {
    id: 'biz-3',
    category: 'Business',
    title: 'Google Business Profile Description',
    prompt:
      'Meri shop/service ka naam [Business Name] hai in [City], aur hum [Services] dete hain. Google Maps listing ke liye 700-character SEO-friendly description likho.',
  },
  {
    id: 'biz-4',
    category: 'Business',
    title: 'Competitor Offer Comparison Table',
    prompt:
      'Main [Product/Service] start kar raha hoon. Batao is category me 5 common customer complaints kya hoti hain aur main apna offer unse better kaise position kar sakta hoon.',
  },
  {
    id: 'biz-5',
    category: 'Business',
    title: '1-Week Content Calendar for Small Brand',
    prompt:
      '[Business Type, e.g., Local Cafe / Tuition Center] ke liye 7 din ka practical social media plan banao — 3 reels, 2 carousels, 2 stories ideas with low-budget shooting tips.',
  },

  // Coding (5)
  {
    id: 'cod-1',
    category: 'Coding',
    title: 'Debug Error Without Guessing',
    prompt:
      'Mujhe ye error aa raha hai:\n[Paste Error]\nYe mera code snippet hai:\n[Paste Code]\nBatao root cause kya hai, aur minimal fix do bina baaki logic tode.',
  },
  {
    id: 'cod-2',
    category: 'Coding',
    title: 'Explain Code Line-by-Line in Hinglish',
    prompt:
      'Neeche diye code ko beginner-friendly Hinglish me line-by-line samjhao aur batao ki isme koi edge case bug toh nahi hai:\n\n[Paste Code]',
  },
  {
    id: 'cod-3',
    category: 'Coding',
    title: 'Build Responsive Tailwind Component',
    prompt:
      'React + Tailwind CSS me ek mobile-first [Component, e.g., Pricing Card / Search Dropdown] banao jo 360px screen par bina horizontal scroll ke clean dikhe aur accessible focus states rakhe.',
  },
  {
    id: 'cod-4',
    category: 'Coding',
    title: 'DSA Logic & Time Complexity Check',
    prompt:
      'Problem: [Paste DSA Question]. Pehle brute-force approach simple Hinglish me samjhao, phir optimal O(n) / O(n log n) solution dry-run ke saath do.',
  },
  {
    id: 'cod-5',
    category: 'Coding',
    title: 'Git Commit & PR Summary Generator',
    prompt:
      'Maine ye changes kiye hain: [List Changes]. Mere liye ek clean Conventional Commit message aur short Pull Request description (Summary + Testing done) likho.',
  },
];
