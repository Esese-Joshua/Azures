import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#e5e2e2ff',
  },

  // HEADER SECTION
  header: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    // paddingVertical: 50,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  logo: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 3,
    marginRight: 190 
  },
  rightIcons: {
    flexDirection: 'row',
    gap: 14
  },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 30,
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 600,
  },
  viewAll: {
    fontSize: 16,
    color: '#4A6CF7'
  },

  // Feature Card Section
  cardContainer: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    // justisfyContents: 'center'
  },
  card: {
    width: '25%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 18,
    marginRight: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shaddowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle:{
    marginTop: 15,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center'
  },
  cardText: {
    marginTop: 6,
    fontSize: 13,
    color: '#777',
    textAlign:'center',
    lineHeight: 20,
  },

  // Main content. BUILT FOR YOU SECTION
  mainContent: {
    backgroundColor: '#6578c3ff',
    marginTop: 24,
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderTopLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  contentTitle: {
    fontSize: 30,
    fontWeight: 700,
    color: '#fff',
  },
  contentText: {
    marginTop: 8,
    fontSize: 20,
    color: '#E0E6FF',
    lineHeight: 30
  },
  contentCard: {
    backgroundColor: '#fff',
    marginTop: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shaddowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  contentIcons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contentIcon: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  contentIconText: {
    marginleft: 10,
    fontSize: 15,
    fontWeight: 500,

  },
  
}




const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView 
        contentInsetAdjustmentBehavior='automatic'
        contentContainerStyle={{ paddingBottom:120 }}
      >
      <View style={styles.header}>
        <Ionicons name="menu" size={24} color="#000" />

        <Text style={styles.logo}> AZURES </Text>

        <View style={styles.rightIcons}>
          <Ionicons name="notifications" size={24} color="black" />
          <Ionicons name="bulb-sharp" size={24} color="black" />
        </View>
      </View>

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}> Quality Features </Text>
        <Text style={styles.viewAll}> View All </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardContainer}
      >
        <View style={styles.card}>
          {/* <MaterialIcons name="sunny" size={24} color="#F4B400" /> */}
          <Ionicons name="sunny-outline" size={36} color="#F4B400" />
          <Text style={styles.cardTitle}> Eye Friendly </Text>
          <Text style={styles.cardText}> Light & Dark and Auto Dark Protection </Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="happy-outline" size={36} color="#4CAF50" />
          <Text style={styles.cardTitle}> Easy Code </Text>
          <Text style={styles.cardText}>
            Built for you and me copy and paste code.
          </Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="shield-checkmark-outline" size={36} color="#4A6CF7" />
          <Text style={styles.cardTitle}> Elite Quality </Text>
          <Text style={styles.cardText}>
            Built with care and every detail in mind.
          </Text>
        </View>        
      </ScrollView>



      {/* Main content section */}
      <View style={styles.mainContent}>
        <Text style={styles.contentTitle}> Built For You </Text>
        <Text style={styles.contentText}>
          Our products suits your website, running incredibly fast and provide an umatched UX and UI
        </Text>


        {/* Content card */}
        <View style={styles.contentCard}>
          <View style={styles.contentIcons}>

            <View style={styles.contentIcon}>
              <FontAwesome name="globe" size={36} color="#6f6de5ff" />
              <Text style={styles.contentIconText}> Mobile Website </Text>
            </View>

            <View style={styles.contentIcon}>
              <FontAwesome5 name="mobile" size={36} color="#b6963fff" />
              <Text style={styles.contentIconText}> Mobile PWA </Text>
            </View>

            <View style={styles.contentIcon}>
              <FontAwesome name="user" size={36} color="#4e98afff" />
              <Text style={styles.contentIconText}> Intuitive Interface </Text>
            </View>

            <View style={styles.contentIcon}>
              <Ionicons name="cube-sharp" size={36} color="#4CAF50" />
              <Text style={styles.contentIconText}> Highly Flexible </Text>
            </View>

          </View>

        </View>
      </View>    

    </ScrollView>   

    </View>
  )
}

export default HomeScreen
