import{ View, FlatList, StyleSheet} from 'react-native';
import PhotoCard from '../components/PhotoCard'
import { colors } from '../theme'
import { PHOTOS } from '../data'
const FavoriteScreen = ({ontoggle, favorite}) => {
    const favPhotos = PHOTOS.filter((p) => favorite.include(p.id))

    if(favPhotos.length === 0){
return(
<View style = {styles.empty}>
            <Text>Favorite Screen</Text>
             <Text style ={styles.emptyText}>ยังไม่มีรูปที่กดถูกใจ</Text>
             <Text style ={styles.emptyHint}>กดหัวใจในแท็บ Gallery ก่อน</Text>
       </View>

)

    }
    return (
        <View>
           <FlatList
           data = {favPhotos}
           keyExtractor={(item) => item.id}
           numColumns={2}
           columnWrapperStyle={styles.row}
           contentContainerStyle={styles.list}
           renderItem={({item})=>{
            return(
                <PhotoCard photo={item} ontoggle={ontoggle} isFav={favorite.includes}/>
            )
           }}

           />
       </View>
    )
}

const styles = StyleSheet.create({
    list: {
        padding: 14
    },
    row: {
        justifyContent: 'space-between'
    },
    empty: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 30
    },
    emptyText: {
        color: colors.text,
        fontSize: 18,
        fontWeight: '700'
    },
    emptyHint: {
        color: colors.muted,
        fontSize: 15,
        marginTop: 6
    }
})

export default FavoriteScreen
