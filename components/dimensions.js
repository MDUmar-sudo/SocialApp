import { Dimensions } from "react-native";
import DeviceInfo from "react-native-device-info"

const { width, height } = Dimensions.get('window');
const isSmall = width <= 375 && !DeviceInfo.hasNotch();

// for scaling based on device width
const guidelineBaseWidth = () => {
    if (isSmall) {
        return 330; // iPhone 8 and smaller
    }
    return 350; // iPhone 8 Plus and larger
};

const horizontalScale = (size) => (width / guidelineBaseWidth()) * size;

// for scaling based on device height
const guidelineBaseHeight = () => {
    if (isSmall) {
        return 550; // iPhone 8 and smaller
    }else if (width >410) {
        return 620; // iPhone 8 Plus and smaller
    }
    return 680; // iPhone 8 Plus and larger
};

const verticleScale = (size) => (height / guidelineBaseHeight()) * size;

// for scaling font size based on device width
const guidelineFontSize = () => {
    if (width>410) {
        return 430; // iPhone 8 and smaller

    }
    return 400; // iPhone 8 Plus and larger
};

const scaleFontSize = (size) => Math.round((width / guidelineFontSize()) * size);

export { horizontalScale, verticleScale, scaleFontSize };