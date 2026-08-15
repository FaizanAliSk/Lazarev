import PI from './PI.avif'
import PV from './PV.mp4'

import AV1 from './AV1.webm'
import AV2 from './AV2.webm'
import AV3 from './AV3.webm'

const CTAContent = [
  {
    Title: '$500M+',
    P: 'in funding secured for our clients',
    BV: AV1
  },
  {
    Title: '120+',
    P: 'awards backing our excellence',
    BV: AV2
  },
  {
    Title: '2015',
    P: 'founded, 10+ years of experience',
    BV: AV3
  },
  {
    Title: 'San Francisco, CA',
    P: 'AI product design agency',
    BV: ''
  },
  {
    Title: 'full-cycle product design',
    P: 'from user research to production-ready design systems',
    BV: ''
  }
];

const dropdownMenu = [
  {
    title: "What we do",
    links: [
      {
        title: "AI & data product UX full redesign",
        url: "/ai-data-product-ux-full-redesign",
      },
      {
        title: "AI product launch",
        url: "/ai-product-launch",
      },
      {
        title: "AI UX patterns to add to existing product",
        url: "/ai-ux-patterns-to-add-to-existing-product",
      },
      {
        title: "Brand, website & demo for AI products",
        url: "/brand-website-demo-for-ai-products",
      },
    ],
  },

  {
    title: "Industries",
    links: [
      { title: "🔥 AI & ML", url: "/solutions/ai-ml" },
      { title: "Fintech", url: "/solutions/fintech" },
      { title: "Web3", url: "/solutions/web3" },
      { title: "Edtech", url: "/solutions/edtech-design <hr />" },

      { title: "Logistics", url: "/solutions/logistics-design" },
      { title: "Healthcare", url: "/solutions/healthcare-design" },
      { title: "Enterprise", url: "/solutions/enterprise-design" },
      { title: "Real estate", url: "/solutions/real-estate <hr />" },

      { title: "Legal tech", url: "/solutions/for-legal-tech-design" },
      { title: "Ad/marktech", url: "/solutions/adtech-design" },
      { title: "Media/content", url: "/solutions/media-content-design" },
      { title: "Travel & event", url: "/solutions/travel-events-design" },
      { title: "Websites", url: "/solutions/websites-design" },
    ],
  },

  {
    title: "Cases",
    links: [
      { title: "Browse all", url: "/cases" },
      { title: "Startups", url: "/for/startups" },
      { title: "Enterprises", url: "/for/enterprises" },
      { title: "Scaleups", url: "/for/scaleups" },
    ],
  },
];

export default dropdownMenu;

export {
    PI,
    PV,
    CTAContent,
    dropdownMenu
}