import React from 'react';
import {
  ControllerRenderProps,
  FieldValues,
  useController,
  useForm,
} from 'react-hook-form';
import {
  FlatList,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
  Modal,
} from 'react-native';
import InputText from '../InputText/InputText';
import { SELECT_OPTIONS } from '../Types/Types';
import MainBackground from '../../MainBackground';
import CrossIcon from '../../../assets/icons/CrossIcon';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { DimensionConstants, height } from '../../../constants/DimensionConstants';
import CustomText from '../../CustomText';

type AutocompleteProps = {
  visible: boolean;
  options: SELECT_OPTIONS;
  field: ControllerRenderProps<FieldValues, string>;
  setVisible: (visible: boolean) => void;
  label?: string;
  placeholder?: string;
};

function Autocomplete(props: AutocompleteProps) {
  const { visible, options, field, setVisible, label, placeholder } = props;
  const { control, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const controller = useController({ control, name: 'search' });
  const theme = useSelector((state: RootState) => state.theme.theme);
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setVisible(false)}>
      <View style={{ flex: 1, backgroundColor: 'rgba(52, 52, 52, 0.50)' }}>
        <View style={{ flex: 1 }} />
        <View style={{ flex: 1 / 0.5, backgroundColor: theme?.colors?.ChildBackground, borderTopRightRadius: 20, borderTopLeftRadius: 20 }} >
          <View style={{ margin: 20, borderRadius: 10, }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: 10,
              }}>

              <View style={{ justifyContent: 'center' }}>
                <CustomText h20 color={theme?.colors?.primaryColor} fontWeight={"600"} h20Style={{ textAlign: 'center', marginBottom: DimensionConstants?.ten }}>
                  {placeholder ?? label}
                </CustomText>
              </View>
              <View style={{ alignItems: 'center' }}>
                <TouchableOpacity
                  onPress={() => {
                    setVisible(false);
                  }}>
                  <CrossIcon color={theme?.colors?.textColor} />
                  {/* <Image
                    source={{
                      uri: 'https://cdn-icons-png.flaticon.com/128/318/318426.png',
                    }}
                    style={{height: 30, width: 30}}
                  /> */}
                </TouchableOpacity>
              </View>
            </View>
            <View style={{marginHorizontal:10}}>
              <InputText
                //@ts-ignore

                field={controller.field}
                formState={controller.formState}
                textInputProps={{
                  placeholder: 'Search',
                }}
              />
            </View>
            <FlatList
              data={options.filter(
                option =>
                  option.label
                    .toLowerCase()
                    .indexOf(watch('search').toLowerCase()) !== -1,
              )}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    field.onChange(`${item.value}`);
                    setTimeout(() => {
                      setVisible(false);
                    }, 100);
                  }}>
                  <View
                    style={{
                      alignItems: 'center',
                      paddingHorizontal: 20,
                      flexDirection: 'row',
                      height: 50,
                    }}>
                    <CustomText
                      h16
                      color={theme?.colors?.textColor}
                      style={{
                        backgroundColor:
                          `${item.value}` === `${field.value}`
                            ? 'primary'
                            : 'text',
                      }}>
                      {item.label}
                    </CustomText>
                  </View>
                </Pressable>
              )}
              keyExtractor={item => `${item.value}`}
              ItemSeparatorComponent={() => (
                <View style={{ height: 1, backgroundColor: 'gray' }} />
              )}
              ListFooterComponent={() => (
                <View style={{ height: 1, backgroundColor: 'gray' }} />
              )}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default Autocomplete;
