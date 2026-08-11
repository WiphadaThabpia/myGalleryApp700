import { useState } from 'react';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity} from 'react-native';
import { PHOTOS } from './src/data';//เอาที่ตั้งชื่อมา
import { colors, TOP_INSET } from './src/theme';//เอาที่ตั้งชื่อมา
import GalleryScreen from './src/screens/GalleryScreen';//เอาที่ตั้งชื่อมา
import FavoriteScreen from './src/screens/FavoriteScreen';//เอาที่ตั้งชื่อมา


export default function App() {
  const [tab, setTab] = useState('gallery');

  const [favorite, setFavorie] = useState([])

  const toggleFavorite = (id) => {
    setFavorie((prev) => prev.includes(id)? prev.filter((x) => x !== id) : [...prev.id])
  }

  return (
    <View style={styles.root}>
      <ExpoStatusBar style='light' />
      <View style={[styles.header, {paddingTop: TOP_INSET + 10}]}>
        <Text style={styles.title}>{tab === 'gallery' ? 'เเกลเลอรี่' : 'รูปที่ถูกใจ'}</Text>
      </View>
      <View style={styles.body}>
        { tab === 'gallery' ? 
        <GalleryScreen onToggle={toggleFavorite} favorite={favorite} /> : 
        <FavoriteScreen onToggle={toggleFavorite} favorite={favorite} />}
      </View>
    <View style={styles.tabbar}>
      {/*<Text style={{color: colors.cyan}}>{tab}</Text>*/}
      <TabButton label='Gallery' pressing={() => setTab('gallery')} active={tab ===
        'gallery'}/>
      <TabButton label={'Favorite (${})'} pressing={() => setTab('favorite')}
      active={tab === 'favorite'} />
    </View>
    </View>
  );
}

const TabButton = ({ label, pressing, active }) => {
  return (
    <TouchableOpacity style={styles.tab} onPress={pressing}>
      <Text style={[styles.tabText, active && styles.tabActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface
  },
  title: {
    color: colors.cyan,
    fontSize: 22,
    fontWeight: '700'
  },
  body: {
    flex: 1
  },
  tabbar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center'
  },
  tabText: {
    color: colors.muted,
    fontSize: 16,
    fontWeight: '600'
  },
  tabActive: {
    color: colors.cyan
  }
});
