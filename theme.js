import { Platform, StatusBar } from "react-native";

export const colors = {
    bg:  '#0d1117',
    surface: '#161b22',
    border: '#30363d',
    text: '#c9d1d9',
    muted: '#8b949e',
    cyan: '#61dafb',
    beart: '#f778ba'
}

export const TOP_INSET = Platform.OS == 'android' ? StatusBar.currentHeight || 0 : 44;