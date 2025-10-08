import { t } from 'i18next';
import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Platform,
  FlatList,
  InteractionManager,
} from 'react-native';

const { height } = Dimensions.get('window');
const ITEM_HEIGHT = 50;
const VISIBLE_ITEMS = 5;

const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabi I',
  'Rabi II',
  'Jumada I',
  'Jumada II',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhu al-Qi'dah",
  'Dhu al-Hijjah',
];

const DEFAULT_MONTH_DAYS = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];

const HijriDatePicker = ({
  onConfirm,
  onCancel,
  initialHijriDate = { day: 10, month: 6, year: 1446 },
}) => {
  const yearList = useMemo(
    () => Array.from({ length: 301 }, (_, i) => 1300 + i),
    [],
  );
  const monthList = useMemo(
    () => Array.from({ length: 12 }, (_, i) => i + 1),
    [],
  );

  const [selectedYear, setSelectedYear] = useState(initialHijriDate.year);
  const [selectedMonth, setSelectedMonth] = useState(initialHijriDate.month);
  const [selectedDay, setSelectedDay] = useState(initialHijriDate.day);

  // Update state when initialHijriDate changes
  useEffect(() => {
    setSelectedYear(initialHijriDate.year);
    setSelectedMonth(initialHijriDate.month);
    setSelectedDay(initialHijriDate.day);
  }, [initialHijriDate.year, initialHijriDate.month, initialHijriDate.day]);

  const getDaysInMonth = monthIndex => DEFAULT_MONTH_DAYS[monthIndex - 1] || 30;

  const dayList = useMemo(
    () =>
      Array.from({ length: getDaysInMonth(selectedMonth) }, (_, i) => i + 1),
    [selectedMonth],
  );

  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);

  // Calculate the middle position offset
  const MIDDLE_OFFSET = ITEM_HEIGHT * Math.floor(VISIBLE_ITEMS / 2);

  const scrollToIndex = (ref, index) => {
    if (ref?.current && index >= 0) {
      // Use scrollToOffset instead of scrollToIndex for more precise control
      const offset = index * ITEM_HEIGHT;
      ref.current.scrollToOffset({
        offset,
        animated: true,
      });
    }
  };

  const scrollToIndexImmediate = (ref, index) => {
    if (ref?.current && index >= 0) {
      const offset = index * ITEM_HEIGHT;
      ref.current.scrollToOffset({
        offset,
        animated: false,
      });
    }
  };

  useEffect(() => {
    // Initial positioning - scroll to selected items immediately
    const timer = setTimeout(() => {
      InteractionManager.runAfterInteractions(() => {
        const dayIndex = dayList.findIndex(day => day === selectedDay);
        const monthIndex = monthList.findIndex(
          month => month === selectedMonth,
        );
        const yearIndex = yearList.findIndex(year => year === selectedYear);

        if (dayIndex >= 0) scrollToIndexImmediate(dayRef, dayIndex);
        if (monthIndex >= 0) scrollToIndexImmediate(monthRef, monthIndex);
        if (yearIndex >= 0) scrollToIndexImmediate(yearRef, yearIndex);
      });
    }, 150);

    return () => clearTimeout(timer);
  }, [dayList, monthList, yearList, selectedDay, selectedMonth, selectedYear]);

  useEffect(() => {
    const max = getDaysInMonth(selectedMonth);
    if (selectedDay > max) {
      setSelectedDay(max);
      setTimeout(() => {
        scrollToIndex(dayRef, max - 1);
      }, 100);
    }
  }, [selectedMonth]);

  const renderFlatPicker = (
    data,
    selectedValue,
    setSelectedValue,
    type,
    ref,
  ) => {
    return (
      <View style={styles.itemWrapper}>
        <FlatList
          ref={ref}
          data={data}
          keyExtractor={(item, index) => `${type}-${item}-${index}`}
          getItemLayout={(_, index) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
          })}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          snapToAlignment="start"
          decelerationRate="fast"
          initialNumToRender={VISIBLE_ITEMS + 4}
          maxToRenderPerBatch={VISIBLE_ITEMS + 4}
          windowSize={VISIBLE_ITEMS + 2}
          removeClippedSubviews={false}
          contentContainerStyle={{
            paddingTop: MIDDLE_OFFSET,
            paddingBottom: MIDDLE_OFFSET,
          }}
          onScrollToIndexFailed={info => {
            setTimeout(() => {
              ref?.current?.scrollToOffset({
                offset: Math.min(info.index, data.length - 1) * ITEM_HEIGHT,
                animated: false,
              });
            }, 50);
          }}
          onMomentumScrollEnd={event => {
            const offsetY = event.nativeEvent.contentOffset.y;
            const index = Math.round(offsetY / ITEM_HEIGHT);
            const clampedIndex = Math.max(0, Math.min(index, data.length - 1));
            const selected = data[clampedIndex];
            if (selected !== selectedValue) {
              setSelectedValue(selected);
            }
          }}
          renderItem={({ item, index }) => {
            const isSelected = item === selectedValue;
            return (
              <TouchableOpacity
                style={[styles.item, isSelected && styles.selectedItem]}
                activeOpacity={0.7}
                onPress={() => {
                  setSelectedValue(item);
                  scrollToIndex(ref, index);
                }}
              >
                <Text
                  style={[styles.itemText, isSelected && styles.selectedText]}
                >
                  {type === 'month' ? HIJRI_MONTHS[item - 1] : item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    );
  };

  const handleConfirm = () => {
    const monthName = HIJRI_MONTHS[selectedMonth - 1];
    onConfirm({
      day: selectedDay,
      month: selectedMonth,
      year: selectedYear,
      monthName,
      fullDate: `${selectedDay} ${monthName} ${selectedYear} AH`,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.pickerWrapper}>
        <View style={styles.pickerContainer}>
          {/* Selection indicator - centered */}
          <View style={[styles.selectionIndicator, { top: MIDDLE_OFFSET }]} />

          <View style={styles.row}>
            {renderFlatPicker(
              dayList,
              selectedDay,
              setSelectedDay,
              'day',
              dayRef,
            )}
            {renderFlatPicker(
              monthList,
              selectedMonth,
              setSelectedMonth,
              'month',
              monthRef,
            )}
            {renderFlatPicker(
              yearList,
              selectedYear,
              setSelectedYear,
              'year',
              yearRef,
            )}
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.buttonText}>{t('offer-screens.confirm')}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
        <Text style={styles.buttonText}>{t('common-translation.cancel')}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'transparent',
    maxHeight: height / 2,
  },
  pickerWrapper: {
    flex: 1,
    width: '100%',
    paddingBottom: Platform.OS === 'ios' ? 34 : 1,
  },
  pickerContainer: {
    height: ITEM_HEIGHT * VISIBLE_ITEMS,
    width: '100%',
    backgroundColor: 'black',
    borderRadius: 10,
    overflow: 'hidden',
    flex: 1,
    position: 'relative',
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
  },
  itemWrapper: {
    flex: 1,
    height: '100%',
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    color: '#8E8E93',
    fontSize: 18,
    textAlign: 'center',
  },
  selectedItem: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  selectedText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  selectionIndicator: {
    position: 'absolute',
    height: ITEM_HEIGHT,
    left: 0,
    right: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#3A3A3C',
    zIndex: 1,
    pointerEvents: 'none',
  },
  confirmButton: {
    paddingVertical: 15,
    backgroundColor: '#0E0E0E',
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  cancelButton: {
    paddingVertical: 15,
    backgroundColor: '#0E0E0E',
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  buttonText: {
    color: '#007AFF',
    fontSize: 17,
    fontWeight: '400',
  },
});

export default HijriDatePicker;
