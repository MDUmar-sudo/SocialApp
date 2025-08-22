import React from 'react';
import { Image, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from '../style';

const UserProfileImage = (props) => {
  return (
    <View style={[styles.imageContainer,{borderRadius: props.imageDimensions}]}>
      <Image source={props.profileImage} style={{ width: props.imageDimensions, height:props.imageDimensions}} />
    </View>
  );
};
UserProfileImage.propTypes = {
  profileImage: PropTypes.any.isRequired,
  imageDimensions: PropTypes.number.isRequired,
};

export default UserProfileImage;
