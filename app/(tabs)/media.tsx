import React, {useState} from 'react'
import { View, Text, TextInput, ScrollView, Button, TouchableOpacity, Image } from 'react-native'
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";



const Media = () => {
  const router = useRouter()
  const [media, setMedia] = useState(null)

  const pickMedia = async() => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status != 'granted') {
      alert("Gallery permission is required.")
    }

    // image or video picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      allowsMultipleSelection: false,
      // videoQuality: ImagePicker.UIImagePickerControllerQualityType,
      aspect: [4, 3],
      quality: 1 // 1 means good, 0 means poor quality
    });

    if (!result.canceled) {
      const asset = result.assets[0]
      setMedia({
        uri: asset.uri,
        type: asset.type === "video" ? "video" : "image"
      })
    }
  }

  // TAKE PHOTO
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()
    if (status !== 'granted') {
      alert('Camera permission is required!')
      return
    }

    const result = await ImagePicker.launchCameraAsync({
      // allowsEditing: true,
      aspect: [4, 3],
      quality: 1
    })

    if (!result.canceled) {
      const asset = result.assets[0]
      setMedia({
        uri: asset.uri,
        type: "image"
      })
    }
    // console.log(result)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Media</Text>

      <TouchableOpacity style={styles.button} onPress={pickMedia}>
        <Text style={styles.buttonText}>Select Photo or Video</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#16A34A' }]}
        onPress={takePhoto}
      >
        <Text style={styles.buttonText}>Take Photo</Text>
      </TouchableOpacity>


      {media && (
        <View style={styles.card}>
          {media.type === 'image' ? (
            <Image source={{ uri: media.uri }} style={styles.media} />
          ) : (
            <Video
              source={{ uri: media.uri }}
              style={styles.media}
              useNativeControls
              resizeMode="contain"
              isLooping
            />
          )}

          <Text style={styles.caption}>
            {media.type === 'image' ? 'Image selected' : 'Video selected'}
          </Text>
        </View>
      )}
    </View>
  )

}

export default Media

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
    justifyContent: 'center'
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 30
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 30,
    elevation: 4
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 14,
    elevation: 6
  },
  media: {
    width: '100%',
    height: 260,
    borderRadius: 16
  },
  caption: {
    marginTop: 12,
    textAlign: 'center',
    color: '#64748B',
    fontSize: 13
  }
}