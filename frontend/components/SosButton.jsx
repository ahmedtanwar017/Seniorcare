import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';


export default function SosButton({ onPress }) {
return (
<TouchableOpacity style={styles.sosButton} onPress={onPress}>
<Text style={styles.sosText}>SOS</Text>
</TouchableOpacity>
);
}


const styles = StyleSheet.create({
sosButton: {
backgroundColor: 'red',
width: 160,
height: 160,
borderRadius: 80,
justifyContent: 'center',
alignItems: 'center',
elevation: 6
},
sosText: {
color: '#fff',
fontSize: 50,
fontWeight: '800'
}
});



// {
//   "name": "frontend",
//   "version": "0.0.1",
//   "private": true,
//   "scripts": {
//     "android": "react-native run-android",
//     "ios": "react-native run-ios",
//     "lint": "eslint .",
//     "start": "react-native start",
//     "test": "jest"
//   },
//   "dependencies": {
//     "@react-native/new-app-screen": "0.81.4",
//     "@react-navigation/native": "^6.1.9",
//     "@react-navigation/native-stack": "^6.9.17",
//     "axios": "^1.12.2",
//     "react": "19.1.0",
//     "react-native": "0.81.4",
//     "react-native-safe-area-context": "^5.6.1",
//     "react-native-screens": "^4.16.0"
//   },
//   "devDependencies": {
//     "@babel/core": "^7.25.2",
//     "@babel/preset-env": "^7.25.3",
//     "@babel/runtime": "^7.25.0",
//     "@react-native-community/cli": "20.0.0",
//     "@react-native-community/cli-platform-android": "20.0.0",
//     "@react-native-community/cli-platform-ios": "20.0.0",
//     "@react-native/babel-preset": "0.81.4",
//     "@react-native/eslint-config": "0.81.4",
//     "@react-native/metro-config": "0.81.4",
//     "@react-native/typescript-config": "0.81.4",
//     "@types/jest": "^29.5.13",
//     "@types/react-test-renderer": "^19.1.0",
//     "eslint": "^8.19.0",
//     "jest": "^29.6.3",
//     "prettier": "2.8.8",
//     "react-test-renderer": "19.1.0"
//   },
//   "engines": {
//     "node": ">=20"
//   }
// }
