import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';


export default function LargeButton({ title, onPress }) {
return (
<TouchableOpacity style={styles.button} onPress={onPress}>
<Text style={styles.text}>{title}</Text>
</TouchableOpacity>
);
}


const styles = StyleSheet.create({
button: {
backgroundColor: '#e53935',
paddingVertical: 18,
paddingHorizontal: 40,
borderRadius: 50,
elevation: 5
},
text: {
color: '#fff',
fontSize: 20,
fontWeight: '700',
textAlign: 'center'
}
});