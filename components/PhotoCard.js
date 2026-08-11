import { Viwe, Image, Text, TouchableOpacity } from 'react-native'
import { colors } from '../theme';
import { PHOTOS } from '../data';

const PhotoCard = ({ photo, onToggle, isfav }) => {
    return(
        <View style={styles.card}>
            <Image style={styles.image} source={{ uri: item.uri }} />
            <View style={styles.footer}>
              <Text style={styles.title}>{item.title}</Text>
              {<TouchableOpacity onPress={() => onToggle(PhotoCard.id)}>
                <Text style={[styles.heart, isfav && styles.heartOn]}>{isfav ? '\u2665' : '\u2661'}</Text>
              </TouchableOpacity>}
            </View>
          </View>
    )
}

const styles = StyleSheet.create({
    card: {
        width: '48%',padding: 14, backgroundColor: colors.surface, borderWidth: 1,borderColor: colors.border,borderRadius: 12,overflow: 'hidden',},
    image: {width: '100%', aspectRatio: 1 },
    title: {flex: 1,color: colors.text,fontSize: 14,marginRight: 8,},
    footer: {
        flexDirection: 'row',justifyContent: 'space-between',alignItems: 'center',paddingHorizontal: 10, paddingVertical: 8, },
    heart: {fontSize: 24,color: colors.muted,},
    heartOn: {color: colors.heart,},
    row: {justifyContent: 'space-between',},   
}); 

export default PhotoCard