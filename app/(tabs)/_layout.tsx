import { Tabs } from 'expo-router';
import React from 'react';



// icons
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Fontisto from '@expo/vector-icons/Fontisto';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Octicons from '@expo/vector-icons/Octicons';


export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          // left: 16,
          // right: 16,
          height: 60,
          borderRadius: 20,
          backgroundColor: '#fff',
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 5 },
          shadowRadius: 10,
          // elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
        },
      }}
    >

      <Tabs.Screen
        name="features"
        options={{
          title: 'Features',
          tabBarIcon: ({ focused }) => 
            <Octicons 
              name="heart-fill" 
              size={24} 
              color="pink" 
              // color={focused ? '#999' : '#E57373'}
            />        
        }}
      />
      <Tabs.Screen
        name="media"
        options={{
          title: 'Media',
          tabBarIcon: ({  }) => 
            <MaterialIcons 
              name="perm-media" 
              size={24} 
              color="green" 
            />
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({  }) => 
            <Entypo name="home" size={24} color="lightblue" />
        }}
      />
      <Tabs.Screen
        name="pages"
        options={{
          title: 'Pages',
          tabBarIcon: ({  }) => 
            <FontAwesome 
              name="file" 
              size={24} 
              color="brown" 
            />
        }}
      />        
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({  }) => 
            <Fontisto 
              name="player-settings" 
              size={24} 
              color="grey" 
            />
        }}
      />            
    </Tabs>

    
  );
}
