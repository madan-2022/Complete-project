import { StyleSheet, View, Pressable } from 'react-native';
import React from 'react';
import RightSideArrow from '../../../assets/icons/RightSideArrow';
import CustomText from '../../../components/CustomText';
import { ColorConstants } from '../../../constants/ColorConstants';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { RootState } from '../../../redux/Store';
import { useSelector } from 'react-redux';

interface DocumentComponentProps {
  title: string;
  onPress: () => void;
  viewed?: boolean;
}

const DocumentComponent = ({
  title,
  onPress,
  viewed,
}: DocumentComponentProps) => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.textContainer}>
        <CustomText
          h14
          h14Style={{ color: theme?.primaryTextColor }}
          numberOfLines={viewed ? 1 : undefined}
        >
          {title}
        </CustomText>
        {viewed && (
          <CustomText h12 h12Style={{ color: ColorConstants.green }}>
            Viewed
          </CustomText>
        )}
      </View>
      <View style={styles.iconContainer}>
        <RightSideArrow color={theme?.primaryTextColor} />
      </View>
    </Pressable>
  );
};

export default DocumentComponent;

const styles = StyleSheet.create({
  container: {
    backgroundColor: ColorConstants.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: DimensionConstants.one,
    borderRadius: DimensionConstants.thirty,
    borderColor: ColorConstants.dividerGray,
    justifyContent: 'space-between',
    marginVertical: DimensionConstants.five,
    paddingHorizontal: DimensionConstants.fifteen,
    height: DimensionConstants.sixtyTwo,
  },
  textContainer: {
    flex: DimensionConstants.ten,
    justifyContent: 'center',
    paddingRight: DimensionConstants.eight,
  },
  iconContainer: {
    flex: DimensionConstants.one,
    alignItems: 'flex-end',
  },
});
