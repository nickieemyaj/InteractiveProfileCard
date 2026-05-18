import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TextInput } from 'react-native';

export default function App() {
  const [visitorName, setVisitorName] = useState('');

  return (
    <View style={s.screen}>
      <Image 
        source={{ uri: 'https://i.postimg.cc/7hRyV5GT/me.jpg' }}
        style={s.photo} 
      />
      
      <Text style={s.name}>Jaymee Imutan</Text>
      <Text style={s.course}>Bachelor of Multimedia Arts</Text>
      
      <Text style={s.bio}>
        Multimedia Arts student with a deep passion for visual storytelling. I specialize in travel photography and love capturing the finer details through crisp product photography.
      </Text>

      <Text style={s.greeting}>
        {visitorName ? `✨ Hello, ${visitorName}! Welcome to my page. ✨` : '👋 Welcome! Tell me your name below.'}
      </Text>

      <TextInput
        style={s.input}
        placeholder="Type your name here..."
        placeholderTextColor="#aaa"
        value={visitorName}
        onChangeText={(text) => setVisitorName(text)}
      />
    </View>
  );
}

const s = StyleSheet.create({
  screen: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 24,             
  },
  photo: { 
    width: 120, 
    height: 120, 
    borderRadius: 60 
  },
  name: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginTop: 12 
  },
  course: { 
    fontSize: 16, 
    color: '#555',           
    marginTop: 4, 
    marginBottom: 12 
  },
  bio: { 
    fontSize: 14, 
    color: '#888',
    textAlign: 'center',     
    lineHeight: 20,          
    marginBottom: 24,
  },
  greeting: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ff4a7d', 
    textAlign: 'center',
    marginBottom: 12,
  },
  input: {
    width: '100%',
    maxWidth: 280,
    height: 44,
    borderColor: '#ffb3c6', 
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 16,
    color: '#333',
    textAlign: 'center',
    backgroundColor: '#fffbfe', 
  }
});