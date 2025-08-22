import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
} from 'react-native';
import styles from '../../style';
import UserProfileImage from '../userProfileImage';
import { horizontalScale } from '../dimensions';
import { ProfileNavigator } from '../Navigation/MainNavigation';

const Profile = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.globalStyle}>
      <ScrollView contentContainerStyle={styles.profileScrollView}>
        <View style={styles.profilePageImageContainer}>
          <UserProfileImage
            profileImage={require('../../assets/images/default_profile.png')}
            imageDimensions={horizontalScale(110)}
          />
        </View>
        <Text style={styles.profileUserName}>Emannuel Robertsen</Text>
        <View style={styles.userStatsContainer}>
          <View>
            <Text style={styles.statAmt}>45</Text>
            <Text style={styles.statType}>Following</Text>
          </View>
          <View style={styles.statBorder} />
          <View>
            <Text style={styles.statAmt}>30M</Text>
            <Text style={styles.statType}>Followers</Text>
          </View>
          <View style={styles.statBorder} />
          <View>
            <Text style={styles.statAmt}>100</Text>
            <Text style={styles.statType}>Posts</Text>
          </View>
        </View>
        <View style={styles.globalStyle}>
          <ProfileNavigator />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
