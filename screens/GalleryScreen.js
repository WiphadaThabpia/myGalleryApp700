import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { StyleSheet, View, FlatList } from 'react-native';
import { PHOTOS } from '../data';
import PhotoCard from "../components/PhotoCard";

// 1. กำหนด default favorite = [] กัน undefined
export default function GalleryScreen({ ontoggle, favorite = [] }) {
  return (

    <View style={{ flex: 1 }}>
      <ExpoStatusBar style='light' />
      <FlatList
        data={PHOTOS}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          return (
            <PhotoCard 
              Photo={item} 
              ontoggle={ontoggle} 
              isFav={favorite?.includes(item.id)} 
            />
          );
        }}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  list: {
    padding: 14
  },
  row: {
    justifyContent: 'space-between'
  }
});