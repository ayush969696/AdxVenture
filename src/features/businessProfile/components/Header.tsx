import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import {headerLogo} from '../data/businessProfile';
import {SvgIcon} from './SvgIcon';

type HeaderProps = {
  onBackPress?: () => void;
  onSharePress?: () => void;
};

export function Header({onBackPress, onSharePress}: HeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.shell, {paddingTop: insets.top}]}>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          onPress={onBackPress}
          style={styles.backButton}>
          <SvgIcon name="back" size={scale(24)} color="#FF5A00" />
        </Pressable>

        <Image source={headerLogo} style={styles.logo} resizeMode="contain" />

        <Pressable
          accessibilityRole="button"
          onPress={onSharePress}
          style={styles.shareButton}>
          <Text style={styles.shareText}>Share</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#E7E7E7',
    borderBottomWidth: 1,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    height: verticalScale(66),
    justifyContent: 'space-between',
    paddingHorizontal: scale(10),
  },
  backButton: {
    alignItems: 'center',
    height: scale(32),
    justifyContent: 'center',
    width: scale(32),
  },
  logo: {
    height: verticalScale(43),
    width: scale(150),
  },
  shareButton: {
    alignItems: 'center',
    borderColor: '#FF5A00',
    borderRadius: scale(9),
    borderWidth: 1.5,
    height: verticalScale(34),
    justifyContent: 'center',
    minWidth: scale(74),
    paddingHorizontal: scale(11),
  },
  shareText: {
    color: '#FF5A00',
    fontSize: moderateScale(16),
    fontWeight: '800',
  },
});
