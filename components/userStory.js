import React from 'react';
import { View, Text } from 'react-native';
import styles from '../style';
import { PropTypes } from 'prop-types';
import UserProfileImage from './userProfileImage';
import { horizontalScale } from './dimensions';

const UserStory = (props) => {
  return (
    <View style={styles.userStoryContainer}>
      <UserProfileImage profileImage={props.profileImage} imageDimensions={horizontalScale(58)} />
      <Text style={styles.firstName}>{props.name}</Text>
    </View>
  );
};

UserStory.PropTypes = {
  name: PropTypes.string.isRequired,
  profileImage: PropTypes.any.isRequired,
};

export default UserStory;
