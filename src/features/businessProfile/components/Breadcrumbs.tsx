import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';

type BreadcrumbsProps = {
  items: string[];
};

export function Breadcrumbs({items}: BreadcrumbsProps) {
  return (
    <View style={styles.row}>
      {items.map((item, index) => (
        <React.Fragment key={item}>
          {index > 0 ? <Text style={styles.separator}>/</Text> : null}
          <Text style={styles.item}>{item}</Text>
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: scale(11),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(5),
  },
  item: {
    color: '#657084',
    fontSize: moderateScale(14),
    fontWeight: '500',
    lineHeight: moderateScale(19),
  },
  separator: {
    color: '#9AA1AE',
    fontSize: moderateScale(18),
    fontWeight: '400',
    lineHeight: moderateScale(20),
    paddingHorizontal: scale(5),
  },
});
