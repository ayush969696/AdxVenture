import React, {useRef, useState} from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ActionButtons} from '../components/ActionButtons';
import {AboutSection} from '../components/AboutSection';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {BusinessLinks} from '../components/BusinessLinks';
import {BusinessSummary} from '../components/BusinessSummary';
import {CustomerReviewsSection} from '../components/CustomerReviewsSection';
import {FacilitiesSection} from '../components/FacilitiesSection';
import {FaqSection} from '../components/FaqSection';
import {Header} from '../components/Header';
import {ImageSlider} from '../components/ImageSlider';
import {OverviewSection} from '../components/OverviewSection';
import {PaymentModesSection} from '../components/PaymentModesSection';
import {ServicesSection} from '../components/ServicesSection';
import {UsefulInformationSection} from '../components/UsefulInformationSection';
import {businessProfile, sliderImages} from '../data/businessProfile';

export function BusinessProfileScreen() {
  const scrollViewRef = useRef<ScrollView>(null);
  const [reviewsOffsetY, setReviewsOffsetY] = useState(0);

  const openUrl = async (url: string, fallbackMessage: string) => {
    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return;
    }

    Alert.alert('Demo Action', fallbackMessage);
  };

  const handleShare = async () => {
    await Share.share({
      title: businessProfile.title,
      message: `${businessProfile.title}\n${businessProfile.address}\n${businessProfile.category}`,
    });
  };

  const handleBack = () => {
    Alert.alert('Demo Action', 'Back navigation will be connected here.');
  };

  const handleViewMap = () => {
    const query = encodeURIComponent(businessProfile.address);
    openUrl(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      'Google Maps could not be opened on this device.',
    );
  };

  const handleViewReviews = () => {
    scrollViewRef.current?.scrollTo({
      y: Math.max(reviewsOffsetY - 12, 0),
      animated: true,
    });
  };

  const handleCall = () => {
    openUrl(
      `tel:${businessProfile.phoneNumber}`,
      `Dummy call action for ${businessProfile.phoneNumber}`,
    );
  };

  const handleEnquire = () => {
    openUrl(
      `mailto:${businessProfile.enquiryEmail}?subject=${encodeURIComponent(
        `Enquiry for ${businessProfile.title}`,
      )}`,
      'Dummy enquiry form will be connected here.',
    );
  };

  const handleWhatsapp = () => {
    openUrl(
      `https://wa.me/${businessProfile.whatsappNumber}`,
      'Dummy WhatsApp action will be connected here.',
    );
  };

  const handleWebsite = () => {
    openUrl(
      businessProfile.websiteUrl,
      'Dummy website action will be connected here.',
    );
  };

  const handleReport = () => {
    Alert.alert('Demo Action', 'Report listing flow will be connected here.');
  };

  const handleClaim = () => {
    Alert.alert('Demo Action', 'Claim business flow will be connected here.');
  };

  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <View style={styles.root}>
        <Header onBackPress={handleBack} onSharePress={handleShare} />
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={styles.scrollContent}>
          <Breadcrumbs items={businessProfile.breadcrumbs} />
          <ImageSlider images={sliderImages} />
          <BusinessSummary
            profile={businessProfile}
            onViewMapPress={handleViewMap}
            onViewReviewsPress={handleViewReviews}
          />
          <ActionButtons
            onCallPress={handleCall}
            onEnquirePress={handleEnquire}
            onWhatsappPress={handleWhatsapp}
            onWebsitePress={handleWebsite}
          />
          <BusinessLinks
            profile={businessProfile}
            onReportPress={handleReport}
            onClaimPress={handleClaim}
          />
          <AboutSection profile={businessProfile} />
          <ServicesSection profile={businessProfile} />
          <FacilitiesSection profile={businessProfile} />
          <PaymentModesSection profile={businessProfile} />
          <FaqSection profile={businessProfile} />
          <OverviewSection profile={businessProfile} />
          <View onLayout={event => setReviewsOffsetY(event.nativeEvent.layout.y)}>
            <CustomerReviewsSection profile={businessProfile} />
          </View>
          <UsefulInformationSection profile={businessProfile} />
        </ScrollView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
});
