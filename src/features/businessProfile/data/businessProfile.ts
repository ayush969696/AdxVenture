import image1 from '../../../Assets/image1.webp';
import image2 from '../../../Assets/image2.webp';
import image3 from '../../../Assets/image3.webp';
import logo from '../../../Assets/logo.webp';
import type {BusinessProfile, SliderImage} from '../types/businessProfile';

export const headerLogo = logo;

export const sliderImages: SliderImage[] = [
  {id: 'digital-marketing-overview', source: image1},
  {id: 'agency-services', source: image2},
  {id: 'marketing-team', source: image3},
];

export const businessProfile: BusinessProfile = {
  breadcrumbs: ['Home', 'Dubai', 'Digital Marketing Agency'],
  title: 'ADXVENTURE UAE',
  address: '27 Dubai, United Arab Emirates',
  phoneNumber: '+971500000000',
  enquiryEmail: 'hello@adxventure.example',
  websiteUrl: 'https://www.addressguru.ae',
  whatsappNumber: '971500000000',
  mapLabel: '(VIEW MAP)',
  category: 'Digital Marketing Agency',
  verifiedLabel: 'AG Verified',
  rating: '5',
  reviewsLabel: '1 Reviews',
  location: 'Dubai',
  views: 'Views - 46',
  businessHoursLabel: 'Business Hours:',
  businessHoursStatus: 'Open',
  reportLabel: 'Report',
  claimLabel: 'Claim this Business',
  aboutTitle: 'ABOUT US',
  aboutDescription:
    'AdxVenture UAE is a trusted platform to discover the best digital marketing agencies in Dubai. It connects businesses with verified agencies offering services like SEO, social media marketing, PPC, content marketing, and web development. With detailed listings, ratings, and essential business information, users can easily compare and choose the right agency for their needs. AdxVenture UAE helps companies improve their online presence, generate quality leads, and grow in a competitive market by finding reliable marketing partners quickly and efficiently.',
  servicesTitle: 'SERVICES',
  servicesIntro: 'AdxVenture UAE provides the following services:',
  services: [
    'Search Engine Optimization',
    'Social Media Marketing',
    'Meta Ads',
    'Google Ads Management',
    'Email Marketing',
    'Website Development',
    'Influencer Marketing',
    'Local SEO',
    'CRM Integration',
    'Chatbot Marketing',
    'Remarketing Campaigns',
    'E-commerce Marketing',
    'Video Marketing',
    'Content Marketing',
    'Pay Per Click',
    'Instagram Marketing',
    'Affiliate Marketing',
    'Lead Generation',
    'App Store Optimization',
    'Graphic Designing',
    'SMS Marketing',
  ],
  facilitiesTitle: 'FACILITIES',
  facilitiesIntro: 'AdxVenture UAE provides the following facilities:',
  facilities: [
    {label: 'Wi-Fi', icon: 'wifi'},
    {label: 'Conference Room', icon: 'conference'},
    {label: 'Waiting Area', icon: 'waitingArea'},
    {label: 'Lounge', icon: 'lounge'},
    {label: 'SEO Tools Access', icon: 'seoTool'},
    {label: 'Social Media Tools', icon: 'megaphone'},
    {label: 'Email Marketing System', icon: 'emailSystem'},
    {label: 'Network Backup System', icon: 'networkBackup'},
    {label: 'Website Development Setup', icon: 'webSetup'},
    {label: 'Latest Software Tools', icon: 'softwareTools'},
    {label: 'Cloud Access', icon: 'cloudAccess'},
    {label: 'Technical Support Team', icon: 'technicalSupport'},
    {label: 'Client Meeting Room', icon: 'meetingRoom'},
    {label: 'Washrooms', icon: 'washrooms'},
    {label: 'Reception area', icon: 'reception'},
    {label: 'High Speed Internet', icon: 'internetTower'},
    {label: 'Customer Support', icon: 'customerSupport'},
    {label: 'Modern Office Setup', icon: 'officeSetup'},
    {label: 'Analytics Tools Setup', icon: 'analyticsSetup'},
    {label: 'Ad Management Platforms', icon: 'adPlatform'},
    {label: '24/7 Availability', icon: 'availability'},
  ],
  paymentModesTitle: 'PAYMENT MODES',
  paymentModesIntro: 'AdxVenture UAE accepts the following payment methods:',
  paymentModes: [
    {label: 'Credit Card', icon: 'creditCard'},
    {label: 'Net Banking', icon: 'bank'},
    {label: 'UPI', icon: 'upi'},
    {label: 'Cash', icon: 'cash'},
    {label: 'Debit Card', icon: 'creditCard'},
  ],
  faqTitle: 'FREQUENTLY ASKED QUESTIONS',
  faqs: [
    {
      question: 'Where is AdxVenture UAE located?',
      answer: 'AdxVenture UAE is located at 27 Dubai, United Arab Emirates, dubai. You can easily find us at this address or view the location on the map above.',
    },
    {
      question: 'What services does AdxVenture UAE offer?',
      answer:
        'AdxVenture UAE offers a wide range of services including: Search Engine Optimization, Social Media Marketing, Meta Ads, Google Ads Management, Email Marketing, Website Development, Influencer Marketing, Local SEO, and more. For complete details, please check the Services section above or contact them directly.',
    },
    {
      question: 'What facilities are available at AdxVenture UAE?',
      answer:
        'AdxVenture UAE provides excellent facilities such as: Wi-Fi, Conference Room, Waiting Area, Lounge, SEO Tools Access, Social Media Tools, Email Marketing System, Network Backup System, among others. These facilities ensure a comfortable and convenient experience for all visitors.',
    },
    {
      question: 'What payment methods does AdxVenture UAE accept?',
      answer: 'AdxVenture UAE accepts the following payment methods: Credit Card, Net Banking, UPI, Cash, Debit Card. This provides flexibility and convenience for all customers.',
    },
    {
      question: 'What type of business is AdxVenture UAE?',
      answer: 'AdxVenture UAE is a Digital Marketing Agency located in dubai. They are committed to providing quality digital marketing agency services to their customers.',
    },
    
  ],
  overviewTitle: 'OVERVIEW',
  overviewParagraphs: [
    {
      text: 'AdxVenture UAE is located at 27 Dubai, United Arab Emirates, dubai. Their services include: Search Engine Optimization, Social Media Marketing, Meta Ads, Google Ads Management, Email Marketing. They accept payments: Credit Card, Net Banking, UPI, Cash, Debit Card.',
    },
    {
      text: 'Scroll to the top for more details about AdxVenture UAE.',
    },
    {
      text: 'Found this listing helpful? Tell AdxVenture UAE you discovered them on',
      highlight: 'AddressGuru UAE.',
    },
  ],
  reviews: {
    title: 'Customer Reviews',
    rating: 5.0,
    basedOnLabel: 'Based on 1 review',
    breakdown: [
      {rating: 5, count: 1},
      {rating: 4, count: 0},
      {rating: 3, count: 0},
      {rating: 2, count: 0},
      {rating: 1, count: 0},
    ],
    items: [
      {
        reviewerName: 'Vikash Sharma',
        reviewerInitial: 'V',
        rating: 5,
        dateLabel: '1 months ago',
        comment: 'best company in dubai',
      },
    ],
  },
  usefulInformationTitle: 'Useful Information',
  usefulInformation: [
    'Avoid any scams while paying directly in advance.',
    'Make payment via Western Union etc at your own risk.',
    'You can accept and make payments from outside the country at your own risk.',
    'AddressGuru UAE is not responsible for any transaction or payments, shipping guarantee, seller or buyer protections.',
    'All trademarks, logos & brand names mentioned belong to their respective owners.',
    'AddressGuru is not responsible for any losses, damages, & disputes arising from user interactions, including but not limited to financial transactions or service agreements.',
  ],
};
