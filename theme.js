import React,{createContext,useContext,useEffect} from 'react';
import {Platform,Appearance} from 'react-native';
export const palettes={
 light:{mode:'light',onAccent:'#FFFFFF',toast:'#293D36',toastText:'#FFFFFF',background:'#FAF9F5',surface:'#FFFFFF',cardAlt:'#F4F5ED',ink:'#293D36',muted:'#647166',border:'#E2E7DC',orange:'#C64B27',green:'#347C5D',orangeSoft:'#FFF0E6',greenSoft:'#EAF2E3',blueSoft:'#EAF2F7',track:'#EBEEE5',hero:'#FAE9D7',heroMuted:'#745F4B',warm:'#815336',chip:'#FFF6E9',warningSoft:'#FFF0DE',warningText:'#8B5A36',shadow:'#2A4534',preview:['#FFF0D8','#E8F0DD']},
 dark:{mode:'dark',onAccent:'#18241D',toast:'#DDEADD',toastText:'#18241D',background:'#111C19',surface:'#1A2924',cardAlt:'#22342C',ink:'#F0F3E9',muted:'#A7B8AA',border:'#35483D',orange:'#FF9467',green:'#9ACFA5',orangeSoft:'#3C2D25',greenSoft:'#293F30',blueSoft:'#233842',track:'#304238',hero:'#3B2D24',heroMuted:'#D7BAA0',warm:'#F1BB8D',chip:'#50392B',warningSoft:'#3C3022',warningText:'#EDC593',shadow:'#000000',preview:['#304031','#1C2C25']}
};
const ThemeContext=createContext(palettes.light);
export const useTheme=()=>useContext(ThemeContext);
export const paletteFor=mode=>palettes[mode==='dark'?'dark':'light'];
export function ThemeProvider({palette,children}){useEffect(()=>{if(Platform.OS==='web'&&typeof document!=='undefined'){document.documentElement.style.colorScheme=palette.mode;document.body.style.backgroundColor=palette.background}else if(Platform.OS!=='web'){Appearance.setColorScheme(palette.mode)}},[palette]);return <ThemeContext.Provider value={palette}>{children}</ThemeContext.Provider>}
