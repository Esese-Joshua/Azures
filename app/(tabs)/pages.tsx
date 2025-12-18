import FontAwesome from '@expo/vector-icons/FontAwesome'
import Ionicons from '@expo/vector-icons/Ionicons'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'



const styles = {
  container: {
    flex: 1,
    backgroundColor: '#7b0f12',
  },

  /* HEADER */
  header: {
    height: 80,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#9e1b1f',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  logo: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 3,
    color: '#fff',
    marginRight: 190,
  },
  rightIcons: {
    flexDirection: 'row',
    gap: 14,
  },

  /* PRODUCT */
  displayProduct: {
    height: 420,
    margin: 16,
    borderRadius: 24,
    backgroundColor: '#9e1b1f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // productPlaceholder: {
  //   color: '#888',
  //   fontSize: 16,
  // },
  userImage: {
    width:'100%',
    height:420,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 25,
  },

  /* FOOTER CARD */
  footerCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  footerTitle: {
    fontSize: 35,
    fontWeight: '700',
    color: '#111',
  },
  footerSubTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 4,
    color: '#333',
  },
  footerText: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 24,
    color: '#7a7d86',
  },

  /* PRICE + QUANTITY */
  pricing: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 20,
    paddingHorizontal: 6,
  },
  qtyBtn: {
    padding: 10,
  },
  quantity: {
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 8,
    color: '#111',
  },

  /* BUTTON */
  button: {
    marginTop: 28,
    backgroundColor: '#f2f2f2',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: '#black',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  qtyBtnDisabled: {
    opacity: 0.35
  }
}





const Pages = () => {
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const unitPrice = 46.99
  const total = (unitPrice * quantity).toFixed(2)

  const increase = () => setQuantity(prev => Math.min(prev + 1, 10))
  const decrease = () => setQuantity(prev => Math.max(prev - 1, 1))

  const addToCart = () => {
    Alert.alert('Added to cart', `Added ${quantity} item(s). Total: $${total}`)
    // console.log('Add to cart', { quantity, total })
  }


  return (
    <ScrollView
      style={styles.container}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons
            name="chevron-back-circle"
            size={28}
            color="#fff"
          />
        </TouchableOpacity>

        <Text style={styles.logo}>AZURES</Text>

        <View style={styles.rightIcons}>
          <MaterialCommunityIcons
            name="dots-horizontal-circle"
            size={26}
            color="#fff"
          />
          <Ionicons name="menu" size={26} color="#fff" />
        </View>
      </View>

      {/* PRODUCT DISPLAY */}
      <View style={styles.displayProduct}>
          <Image source = {{ uri: "https://accounts.termwiki.com/images/thumb.png?f=2fbbe0da-1401085447.jpeg"  }} 
            style={styles.userImage} />
      </View>
      

      {/* FOOTER CARD */}
      <View style={styles.footerCard}>
        <Text style={styles.footerTitle}>𝐕𝐨𝐬𝐬 𝐖𝐚𝐭𝐞𝐫 </Text>
        <Text style={styles.footerSubTitle}>
          Sparkling Water Formula
        </Text>

        <Text style={styles.footerText}>
          Helps promote restful sleep and relaxation with a fast-absorbing,
          water-soluble blend.
        </Text>

        {/* PRICE + QUANTITY */}
        <View style={styles.pricing}>
          <Text style={styles.price}> ${total}</Text>

          <View style={styles.quantityControl}>
            <TouchableOpacity 
              style={[
                styles.qtyBtn,
                quantity===1 && styles.qtyBtnDisabled
              ]}
              onPress={decrease}
              disabled={quantity ===1}
            >

              <FontAwesome name="minus" size={14} color="#111" />

            </TouchableOpacity>

            <Text style={styles.quantity}> {quantity} </Text>

            <TouchableOpacity 
              style={[
                styles.qtyBtn,
                quantity===10 && styles.qtyBtnDisabled
              ]} 
              onPress={increase}
              disabled={quantity===10}
            >
              
              <FontAwesome name="plus" size={14} color="#111" />

            </TouchableOpacity>
          </View>
        </View>

        {/* ADD TO CART */}
        <TouchableOpacity style={styles.button} 
          activeOpacity={0.85}
          onPress={addToCart}
        >

          <Text style={styles.buttonText}> Add to Cart </Text>
        
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default Pages
