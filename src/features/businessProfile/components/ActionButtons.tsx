import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import {SvgIcon} from './SvgIcon';

type ActionButtonsProps = {
  onCallPress?: () => void;
  onEnquirePress?: () => void;
  onWhatsappPress?: () => void;
  onWebsitePress?: () => void;
};

export function ActionButtons({
  onCallPress,
  onEnquirePress,
  onWhatsappPress,
  onWebsitePress,
}: ActionButtonsProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.divider} />
      <View style={styles.buttonRow}>
        <Pressable
          accessibilityRole="button"
          onPress={onCallPress}
          style={[styles.mainButton, styles.callButton]}>
          <SvgIcon name="phone" size={scale(14)} color="#FF5A00" />
          <Text style={styles.callText}>CALL NOW</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={onEnquirePress}
          style={[styles.mainButton, styles.enquireButton]}>
          <SvgIcon name="message" size={scale(15)} color="#111111" />
          <Text style={styles.enquireText}>ENQUIRE NOW</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={onWhatsappPress}
          style={styles.whatsappButton}>
          <SvgIcon name="whatsapp" size={scale(21)} color="#05B94E" />
        </Pressable>

        <Pressable
          accessibilityRole="link"
          onPress={onWebsitePress}
          style={styles.globeButton}>
          <SvgIcon name="globe" size={scale(24)} color="#777777" />
        </Pressable>
      </View>
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(9),
    paddingTop: verticalScale(14),
  },
  divider: {
    backgroundColor: '#E3E5E8',
    height: 1.4,
  },
  buttonRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: scale(9),
    paddingVertical: verticalScale(16),
  },
  mainButton: {
    alignItems: 'center',
    borderRadius: scale(4),
    borderWidth: 1.5,
    flexDirection: 'row',
    height: verticalScale(34),
    justifyContent: 'center',
  },
  callButton: {
    borderColor: '#FF5A00',
    flex: 1.02,
  },
  enquireButton: {
    borderColor: '#111111',
    flex: 1,
  },
  callText: {
    color: '#FF5A00',
    fontSize: moderateScale(11),
    fontWeight: '900',
    marginLeft: scale(5),
  },
  enquireText: {
    color: '#050505',
    fontSize: moderateScale(10.5),
    fontWeight: '900',
    marginLeft: scale(5),
  },
  whatsappButton: {
    alignItems: 'center',
    backgroundColor: '#DFFFF0',
    borderColor: '#23E865',
    borderRadius: scale(4),
    borderWidth: 1,
    height: scale(36),
    justifyContent: 'center',
    width: scale(36),
  },
  globeButton: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#ECECEC',
    borderRadius: scale(4),
    borderWidth: 1,
    height: scale(36),
    justifyContent: 'center',
    width: scale(36),
  },
});
