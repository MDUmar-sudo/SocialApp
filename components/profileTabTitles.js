import React from 'react';
import { Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from '../style';

const ProfileTabTitles = props => {
  return <Text style={[styles.ProfileTabTitle , !props.isFocused && styles.ProfileTabTitleNotFocused]}>{props.title}</Text>;
};

ProfileTabTitles.PropTypes = {
    title: PropTypes.string.isRequired,
    isFocused : PropTypes.bool.isRequired,
};

export default ProfileTabTitles;
