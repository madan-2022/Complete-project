import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MyFinance from './MyFinance/MyFinance.tsx';
import Notification from './Notification/Notification.tsx';
import Profile from './Profile/Profile.tsx';
import Home from './Home/Home.tsx';

import { Text, StyleSheet, Dimensions } from 'react-native';

import NotificationIcon from '../../../assets/icons/BottomTabIcons/NotificationIcon.tsx';
import WalletIcon from '../../../assets/icons/Wallet.tsx';
import ProfileIcon from '../../../assets/icons/ProfileIcon.tsx';
import HomeIcon from '../../../assets/icons/BottomTabIcons/HomeIcon..tsx';
import { t } from 'i18next';

const Tab = createBottomTabNavigator();

const Dashboard = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          const iconSize = 24;
          const color = focused ? '#D71F34' : '#808080';

          const icons: { [key: string]: JSX.Element } = {
            Home: <HomeIcon width={iconSize} height={iconSize} color={color} />,
            'My Finance': (
              <WalletIcon width={iconSize} height={iconSize} color={color} />
            ),
            Notifications: (
              <NotificationIcon
                width={iconSize}
                height={iconSize}
                color={color}
              />
            ),
            'My Profile': (
              <ProfileIcon width={iconSize} height={iconSize} color={color} />
            ),
          };

          return icons[route.name];
        },
        tabBarLabel: ({ focused }) => {
          const labelMap: { [key: string]: string } = {
            Home: t('dashboard-screen.Home'),
            'My Finance': t('dashboard-screen.MyFinance'),
            Notifications: t('dashboard-screen.Notifications'),
            'My Profile': t('dashboard-screen.MyProfile'),
          };
          return (
            <Text
              style={{
                fontSize: 10,
                color: focused ? '#D71F34' : '#808080',
                textAlign: 'center',
              }}
            >
              {labelMap[route.name]}
            </Text>
          );
        },
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,
        tabBarHideOnKeyboard: true,
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="My Finance" component={MyFinance} />
      <Tab.Screen name="Notifications" component={Notification} />
      <Tab.Screen name="My Profile" component={Profile} />
    </Tab.Navigator>
  );
};

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

const styles = StyleSheet.create({
  tabBarStyle: {
    height: hp(60),
    borderTopLeftRadius: wp(20),
    borderTopRightRadius: wp(20),
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    elevation: 10,
  },
});

export default Dashboard;
