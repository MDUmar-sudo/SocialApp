import React from 'react';
import { PropTypes } from 'prop-types';
import UserProfileImage from './userProfileImage';
import { View, Text, Image } from 'react-native';
import {
  Ellipsis,
  Heart,
  MessageCircle,
  BookmarkPlus,
} from 'lucide-react-native';
import { horizontalScale, scaleFontSize } from './dimensions';
import styles from '../style';

const UserPost = props => {
  return (
    <View style={styles.userPostContainer}>
      {/* Post Header */}
      <View style={styles.userPostHeaderContainer}>
        <View style={styles.userPostHeader}>
          <UserProfileImage
            profileImage={props.profileImage}
            imageDimensions={horizontalScale(45)}
          />
          <View style={styles.userPostHeaderTextContainer}>
            <Text style={styles.postUserName}>
              {props.firstname} {props.lastname}
            </Text>
            <Text style={styles.location}>{props.location}</Text>
          </View>
        </View>
        <Ellipsis style={styles.ellipse} size={scaleFontSize(32)} color={'#79869f'} />
      </View>
      {/* Post Image */}
      <View style={styles.userPostImage}>
        <Image source={props.image} />
      </View>
      {/* Like, Comment, Bookmark */}
      <View style={styles.postStatsContainer}>
        <View style={styles.postStatsButton}>
          <Heart size={scaleFontSize(20)} color={'#E93896'} />
          <Text style={styles.postButtonText}>{props.likes}</Text>
        </View>
        <View style={styles.postStatsButton}>
          <MessageCircle size={scaleFontSize(20)} color={'#E93896'} />
          <Text style={styles.postButtonText}>{props.comments}</Text>
        </View>
        <View style={styles.postStatsButton}>
          <BookmarkPlus size={scaleFontSize(20)} color={'#E93896'} />
          <Text style={styles.postButtonText}>{props.bookmarks}</Text>
        </View>
      </View>
    </View>
  );
};
UserPost.PropTypes = {
  firstname: PropTypes.string.isRequired,
  lastname: PropTypes.string.isRequired,
  location: PropTypes.string,
  likes: PropTypes.number.isRequired,
  comments: PropTypes.number.isRequired,
  bookmarks: PropTypes.number.isRequired,
  profileImage: PropTypes.any.isRequired,
  image: PropTypes.any.isRequired,
};

export default UserPost;
