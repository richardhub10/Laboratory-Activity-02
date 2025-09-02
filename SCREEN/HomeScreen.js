import React from 'react';
import { View, Text, Button, StyleSheet, Image, ScrollView } from 'react-native';

// Import the local image file
import kenLogo from './KEN.PNG'; // Adjust the path as needed

const HomeScreen = ({ route, navigation }) => {
  const { userName } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Image
          source={kenLogo}
          style={styles.logo}
        />
        
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  scrollViewContent: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  logo: {
    width: 200,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
});

export default HomeScreen;