import React from 'react';
import { StyleSheet } from 'react-native';
import {
  horizontalScale,
  verticleScale,
  scaleFontSize,
} from './components/dimensions';
import { Ellipse } from 'react-native-svg';

const styles = StyleSheet.create({
  globalStyle: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flexDirection: 'row',
    marginTop: verticleScale(60),
    marginLeft: horizontalScale(24),
    marginRight: horizontalScale(17),
    justifyContent: 'space-between',
    alignContent: 'center',
  },
  title: {
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: 600,
    fontSize: scaleFontSize(24),
    color: '#000000ff',
  },
  touchable: {
    padding: 14,
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
    height: horizontalScale(48),
    width: horizontalScale(48),
    backgroundColor: '#CACDDE',
    borderRadius: horizontalScale(100),
  },
  numberContainer: {
    backgroundColor: '#F35BAC',
    width: horizontalScale(10),
    height: horizontalScale(10),
    borderRadius: horizontalScale(10),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    right: horizontalScale(10),
    top: verticleScale(12),
  },
  numberText: {
    fontFamily: 'Inter_18pt-Regular',
    fontWeight: 600,
    fontSize: scaleFontSize(6),
  },
  flatlistContainer: {
    marginTop: verticleScale(20),
    marginHorizontal: horizontalScale(28),
  },
  userStoryContainer: {
    marginRight: horizontalScale(20),
  },
  imageContainer: {
    borderColor: 'rgb(233, 56, 150)',
    padding: horizontalScale(4),
    borderWidth: 1.5,
  },
  firstName: {
    fontFamily: 'Inter_18pt-Regular',
    fontWeight: 500,
    fontSize: scaleFontSize(14),
    color: '#000000ff',
    textAlign: 'center',
    marginTop: verticleScale(8),
  },
  userPostContainer: {
    marginTop: verticleScale(35),
    borderBottomColor: '#EFF2F6',
    borderBottomWidth: 1,
    paddingBottom: horizontalScale(20),
  },
  userPostHeaderContainer: {
    marginTop: verticleScale(24),
    marginHorizontal: horizontalScale(28),
    flexDirection: 'row',
    alignItems: 'center',
  },
  userPostHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userPostHeaderTextContainer: {
    marginLeft: horizontalScale(10),
    flexDirection: 'column',
    justifyContent: 'center',
  },
  postUserName: {
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: 600,
    fontSize: scaleFontSize(14),
    color: '#000000ff',
  },
  location: {
    fontFamily: 'Inter_18pt-Regular',
    fontWeight: 400,
    fontSize: scaleFontSize(12),
    color: '#79869f',
    marginTop: verticleScale(5),
  },
  ellipse: { marginLeft: horizontalScale(100) },
  userPostImage: {
    marginTop: verticleScale(20),
    marginLeft: horizontalScale(40),
  },
  postStatsContainer: { flexDirection: 'row' },
  postStatsButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticleScale(10),
    marginLeft: horizontalScale(40),
  },
  postButtonText: {
    fontFamily: 'Inter_18pt-Regular',
    fontWeight: 500,
    fontSize: scaleFontSize(14),
    color: '#000000ff',
    marginLeft: horizontalScale(3),
  },
  // Profile Screen Styles
  profileScrollView: { flexGrow: 1 },
  profilePageImageContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: verticleScale(20),
  },
  profileUserName: {
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: 600,
    fontSize: scaleFontSize(20),
    color: '#000000ff',
    textAlign: 'center',
    marginTop: verticleScale(10),
  },
  userStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: verticleScale(20),
    borderBottomColor: '#EFF2F6',
    borderBottomWidth: 1,
    paddingBottom: horizontalScale(40),
    marginHorizontal: horizontalScale(20),
  },
  statAmt: {
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: 600,
    fontSize: scaleFontSize(16),
    color: '#022150',
    textAlign: 'center',
  },
  statType: {
    fontFamily: 'Inter_18pt-Regular',
    fontWeight: 400,
    fontSize: scaleFontSize(14),
    color: '#79869f',
    textAlign: 'center',
  },
  statBorder: {
    width: 1,
    height: '100%',
    backgroundColor: '#EFF2F6',
  },
  ProfileTabTitle: {
    fontFamily: 'Inter_18pt-SemiBold',
    fontWeight: 600,
    fontSize: scaleFontSize(14),
    color: '#000000ff',
  },
  ProfileTabTitleNotFocused: {
    fontFamily: 'Inter_18pt-Regular',
    fontWeight: 300,
    fontSize: scaleFontSize(14),
    color: '#735BAC',
  },
  ProfileTabContentContainer: {

    backgroundColor: '#ffffff',
  },
  ProfileTabContentImageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    padding: horizontalScale(20),
  },
  ProfileTabContentImage: {
    width: horizontalScale(150),
    height: verticleScale(90),
    marginTop: verticleScale(5),
  },
});

export default styles;
