import React, { useEffect, useState } from 'react';
import styles from '../../style';
import Title from '../title';
import UserStory from '../userStory';
import UserPost from '../userPosts';
import { Routes } from '../Navigation/routes';
import { Mail } from 'lucide-react-native';
import {
  SafeAreaView,
  StatusBar,
  useColorScheme,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Platform,
  Switch,
} from 'react-native';
import { scaleFontSize } from '../dimensions';

const Home= ()=>{
  const isDarkMode = useColorScheme() === 'dark';
  const [screenData, setScreenData] = useState(Dimensions.get('screen'));
  // console.log('screenData:', screenData);
  const [isOn, setIsOn] = useState(false);
  // console.log(Platform);
  const userStories = [
    {
      name: 'Joesph',
      id: 1,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Millie',
      id: 2,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Mike',
      id: 3,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Reeva',
      id: 4,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Rahul',
      id: 5,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Umar',
      id: 6,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Sonu',
      id: 7,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Tim',
      id: 8,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Sarah',
      id: 9,
      profileImage: require('../../assets/images/default_profile.png'),
    },
    {
      name: 'Shruti',
      id: 10,
      profileImage: require('../../assets/images/default_profile.png'),
    },
  ];
  const userPosts = [
    {
      id: 1,
      firstname: 'Mark',
      lastname: 'Ruffalo',
      location: 'Simaan,BR',
      likes: 123,
      comment: 45,
      bookmarks: 23,
      profileImage: require('../../assets/images/default_profile.png'),
      image: require('../../assets/images/default_post.png'),
    },
    {
      id: 2,
      firstname: 'Marie',
      lastname: 'Moni',
      location: 'Lucknow,UP',
      likes: 546,
      comment: 905,
      bookmarks: 53,
      profileImage: require('../../assets/images/default_profile.png'),
      image: require('../../assets/images/default_post.png'),
    },
    {
      id: 3,
      firstname: 'Thor',
      lastname: 'Odinson',
      location: 'New Delhi,DL',
      likes: 1023,
      comment: 35,
      bookmarks: 13,
      profileImage: require('../../assets/images/default_profile.png'),
      image: require('../../assets/images/default_post.png'),
    },
    {
      id: 4,
      firstname: 'James',
      lastname: 'Morris',
      location: 'Panaji,Goa',
      likes: 13,
      comment: 25,
      bookmarks: 10,
      profileImage: require('../../assets/images/default_profile.png'),
      image: require('../../assets/images/default_post.png'),
    },
    {
      id: 5,
      firstname: 'Pankaj',
      lastname: 'Chaube',
      location: 'Bhopal,MP',
      likes: 143,
      comment: 95,
      bookmarks: 13,
      profileImage: require('../../assets/images/default_profile.png'),
      image: require('../../assets/images/default_post.png'),
    },
  ];

  // for infinite scrolling the user stories
  const storiesToRender = 4;
  const [userStoryCurrentPage, setUserStoryCurrentPage] = useState(1);
  const [userStoryCurrentData, setUserStoryCurrentData] = useState([]);
  const [isLoadingStories, setisLoadingStories] = useState(false);
  
  // for infinite scrolling the user posts
  const PostsToRender = 2;
  const [userPostCurrentPage, setUserPostCurrentPage] = useState(1);
  const [userPostCurrentData, setUserPostCurrentData] = useState([]);
  const [isLoadingPosts, setisLoadingPosts] = useState(false);

  const pagination = (database, currentPage, renderSize) => {
    // console.log('currentPage', userStoryCurrentPage);
    const startIndex = (currentPage - 1) * renderSize;
    const endIndex = startIndex + renderSize;

    // if index at the end of the data
    if (startIndex >= database.length) return [];

    return database.slice(startIndex, endIndex);
  };

  useEffect(() => {
    // renders user stories at initial page load
    setisLoadingStories(true);
    const getInitialStoryData = pagination(
      userStories,
      userStoryCurrentPage,
      storiesToRender,
    );
    setUserStoryCurrentData(getInitialStoryData);
    setisLoadingStories(false);

    // renders user post at initial page load
    setisLoadingPosts(true);
    const getInitialPostData = pagination(
      userPosts,
      userPostCurrentPage,
      PostsToRender,
    );
    setUserPostCurrentData(getInitialPostData);
    setisLoadingPosts(false);

    Dimensions.addEventListener('change', (result) => {
      console.log('result:', result);
      setScreenData(result.screen);
    });

  }, []);

  return (
      <SafeAreaView style={styles.globalStyle}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <View>
          <FlatList
            ListHeaderComponent={
              <>
                {/* Header with title and message notification */}
                <View style={styles.container}>
                  <Title title={'Let’s Explore'} />
                  <TouchableOpacity style={styles.touchable}>
                    <Mail size={scaleFontSize(20)} color={'#898DAE'} />

                    <View style={styles.numberContainer}>
                      <Text style={styles.numberText}>2</Text>
                    </View>
                  </TouchableOpacity>
                </View>
                {/* User Storis Flatlist */}
                <View style={styles.flatlistContainer}>
                  <FlatList
                    onEndReachedThreshold={0.5}
                    onEndReached={() => {
                      if (isLoadingStories) return;
                      setisLoadingStories(true);
                      const dataToAppend = pagination(
                        userStories,
                        userStoryCurrentPage + 1,
                        storiesToRender,
                      );
                      if (dataToAppend.length > 0) {
                        setUserStoryCurrentPage(userStoryCurrentPage + 1);
                        setUserStoryCurrentData(prev => [
                          ...prev,
                          ...dataToAppend,
                        ]);
                      }
                      setisLoadingStories(false);
                    }}
                    showsHorizontalScrollIndicator={false}
                    horizontal={true}
                    data={userStoryCurrentData}
                    renderItem={({ item }) => (
                      <UserStory
                        key={item.id}
                        name={item.name}
                        profileImage={item.profileImage}
                      />
                    )}
                  />
                </View>
              </>
            }
            onEndReachedThreshold={0.5}
            onEndReached={() => {
              if (isLoadingPosts) return;
              setisLoadingPosts(true);
              const dataToAppend = pagination(
                userPosts,
                userPostCurrentPage + 1,
                PostsToRender,
              );
              if (dataToAppend.length > 0) {
                setUserPostCurrentPage(userPostCurrentPage + 1);
                setUserPostCurrentData(prev => [...prev, ...dataToAppend]);
              }
              setisLoadingPosts(false);
            }}
            showsVerticalScrollIndicator={false}
            data={userPostCurrentData}
            renderItem={({ item }) => (
              <UserPost
                key={item.id}
                firstname={item.firstname}
                lastname={item.lastname}
                location={item.location}
                likes={item.likes}
                comments={item.comment}
                bookmarks={item.bookmarks}
                profileImage={item.profileImage}
                image={item.image}
              />
            )}
          />
        </View>
      </SafeAreaView>
  );
}

export default Home;
