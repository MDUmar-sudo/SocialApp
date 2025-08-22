import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../Screens/Home';
import Profile from '../Screens/Profile';
import { Routes } from './routes';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ProfileTabTitles from '../profileTabTitles';
import ProfileTabContent from '../profileTabContent';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
const ProfileTabs = createMaterialTopTabNavigator();

export const ProfileNavigator = () => {
    return (
      <ProfileTabs.Navigator
        screenOptions={{
          tabBarIndicatorStyle: { backgroundColor: 'transparent' },
          tabBarStyle: { zIndex: 0 },
        }}
      >
        <ProfileTabs.Screen
          name={'Tab1'}
          options={{
            tabBarLabel: ({ focused }) => (
              <ProfileTabTitles isFocused={focused} title={'Photos'} />
            ),
          }}
          component={ProfileTabContent}
        />
        <ProfileTabs.Screen
          name={'Tab2'}
          options={{
            tabBarLabel: ({ focused }) => (
              <ProfileTabTitles isFocused={focused} title={'Videos'} />
            ),
          }}
          component={ProfileTabContent}
        />
        <ProfileTabs.Screen
          name={'Tab3'}
          options={{
            tabBarLabel: ({ focused }) => (
              <ProfileTabTitles isFocused={focused} title={'Saved'} />
            ),
          }}
          component={ProfileTabContent}
        />
      </ProfileTabs.Navigator>
    );
};

const MainDrawer = () => {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name={Routes.Home} component={Home} />
      <Drawer.Screen name={Routes.Profile} component={Profile} />
    </Drawer.Navigator>
  );
};

const MainNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{ header: () => null, headerShown: false }}
      initialRouteName={Routes.HOME}
    >
      <Stack.Screen name={'Drawer'} component={MainDrawer} />
    </Stack.Navigator>
  );
};

export default MainNavigation;
