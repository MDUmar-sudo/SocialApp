import React from 'react';
import { ScrollView, Image, View } from 'react-native';
import styles from '../style';

const ProfileTabContent = () => {
  return (
    <ScrollView
      style={styles.ProfileTabContentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.ProfileTabContentImageContainer}>
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
        <Image
          resizeMode={'contain'}
          style={styles.ProfileTabContentImage}
          source={require('../assets/images/default_post.png')}
        />
      </View>
    </ScrollView>
  );
};

export default ProfileTabContent;
