/* Update this file to personalize the portfolio. Leave unknown details blank. */
window.PORTFOLIO = {
  personal: {
    fullName: 'Fhatheen Nisha R',
    displayName: 'Fhatheen',
    title: 'Aspiring Software Developer',
    introduction: 'Exploring how thoughtful technology can make everyday life a little better.'
  },
  skills: [
    { category: 'Programming Languages', icon: '⌘', items: ['JavaScript', 'PHP', 'SQL'] },
    { category: 'Frontend Development', icon: '▤', items: ['HTML', 'CSS', 'JavaScript'] },
    { category: 'Database', icon: '◉', items: ['SQL', 'MySQL'] },
    { category: 'Tools & Technologies', icon: '⚙', items: ['PDO', 'SVG', 'Draw.io'] },
    { category: 'Currently Learning', icon: '↗', items: [] }
  ],
  projects: [
    {
      name: 'SortVerse',
      description: 'An interactive sorting visualizer for learning nine algorithms through step-by-step animations, operation counters, and algorithm-specific visual panels.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'SVG'],
      image: 'assets/images/sortverse-preview.svg',
      imageAlt: 'A colorful bar visualization representing sorting algorithms',
      github: '',
      demo: ''
    },
    {
      name: 'ShopEase',
      description: 'Team DBMS mini project: a demo shopping portal with product search and filtering, a database-backed cart, and sample order placement. Checkout is for demonstration only.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'PDO', 'MySQL'],
      image: 'assets/images/shopease-preview.svg',
      imageAlt: 'An illustrated product catalog and shopping cart for ShopEase',
      github: '',
      demo: ''
    }
  ],
  education: {
    college: 'Alagappa Chettiar Government College of Engineering and Technology, Karaikudi',
    degree: '',
    department: 'Information Technology',
    academicYear: '',
    details: 'Coursework and project work include databases, algorithms, and web development.'
  },
  achievements: [
    {
      title: 'HealthVault IoT — hackathon presentation',
      description: 'Team concept presentation for supporting remote healthcare with weather-aware alerts, patient monitoring, and local health records.',
      date: '',
      link: ''
    }
  ],
  contact: {
    email: '',
    linkedin: '',
    github: ''
  },
  // Optional: set up a public CountAPI namespace/key for a simple cross-device counter.
  // Replace with your own values. Service availability and retention are controlled by CountAPI.
  visitorCounter: { namespace: '', key: '' }
};
