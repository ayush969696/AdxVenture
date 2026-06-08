import type {ImageSourcePropType} from 'react-native';
import type {BusinessIconName} from '../assets/svgIcons';

export type SliderImage = {
  id: string;
  source: ImageSourcePropType;
};

export type BusinessProfile = {
  breadcrumbs: string[];
  title: string;
  address: string;
  phoneNumber: string;
  enquiryEmail: string;
  websiteUrl: string;
  whatsappNumber: string;
  mapLabel: string;
  category: string;
  verifiedLabel: string;
  rating: string;
  reviewsLabel: string;
  location: string;
  views: string;
  businessHoursLabel: string;
  businessHoursStatus: string;
  reportLabel: string;
  claimLabel: string;
  aboutTitle: string;
  aboutDescription: string;
  servicesTitle: string;
  servicesIntro: string;
  services: string[];
  facilitiesTitle: string;
  facilitiesIntro: string;
  facilities: Facility[];
  paymentModesTitle: string;
  paymentModesIntro: string;
  paymentModes: PaymentMode[];
  faqTitle: string;
  faqs: FaqItem[];
  overviewTitle: string;
  overviewParagraphs: OverviewParagraph[];
  reviews: ReviewSummary;
  usefulInformationTitle: string;
  usefulInformation: string[];
};

export type Facility = {
  label: string;
  icon: BusinessIconName;
};

export type PaymentMode = {
  label: string;
  icon: BusinessIconName;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type OverviewParagraph = {
  text: string;
  highlight?: string;
};

export type RatingBreakdown = {
  rating: number;
  count: number;
};

export type CustomerReview = {
  reviewerName: string;
  reviewerInitial: string;
  rating: number;
  dateLabel: string;
  comment: string;
};

export type ReviewSummary = {
  title: string;
  rating: number;
  basedOnLabel: string;
  breakdown: RatingBreakdown[];
  items: CustomerReview[];
};
