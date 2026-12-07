import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../design/tokens';
import { Screen } from '../ui/primitives';
import { AppIcon } from '../ui/Icon';

export function AccountSettingsScreen({ onBack, onExport, onSignOut }: { onBack?:()=>void; onExport?:()=>void; onSignOut?:()=>void }) {
 return <Screen style={styles.screen}>
  <Pressable onPress={onBack} style={styles.back}><AppIcon name="chevron-left" size={22} color={colors.secondaryText} /></Pressable>
  <Text style={styles.title}>Account</Text>
  <View style={styles.card}>
   {onExport ? <Pressable onPress={onExport} style={styles.row}><AppIcon name="download" size={18} color={colors.secondaryText} /><Text style={styles.label}>Export Your Data</Text><AppIcon name="chevron-right" size={18} color={colors.mutedText} /></Pressable> : null}
   <Pressable onPress={()=>Alert.alert('Delete account','Account deletion is not yet connected to the production deletion workflow. No data has been deleted.')} style={styles.row}><AppIcon name="trash-2" size={18} color="#C45B5B" /><Text style={styles.danger}>Delete Account</Text></Pressable>
  </View>
  <Pressable onPress={onSignOut} style={styles.signOut}><Text style={styles.signOutText}>Sign Out</Text></Pressable>
  <Text style={styles.version}>v1.0.0</Text>
 </Screen>;
}
const styles=StyleSheet.create({
 screen:{padding:20,paddingTop:10},back:{height:38,justifyContent:'center'},title:{color:colors.primaryText,...typography.section,marginBottom:22},
 card:{backgroundColor:colors.surface,borderColor:colors.border,borderRadius:14,borderWidth:1,paddingHorizontal:14},
 row:{alignItems:'center',borderBottomColor:colors.border,borderBottomWidth:StyleSheet.hairlineWidth,flexDirection:'row',minHeight:54},
label:{color:colors.primaryText,...typography.body,flex:1,fontSize:14},chevron:{color:colors.mutedText,fontSize:22},
danger:{color:'#C45B5B',...typography.body,fontSize:14,flex:1},
 signOut:{alignItems:'center',backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:12,borderWidth:1,justifyContent:'center',marginTop:18,minHeight:48},
 signOutText:{color:colors.primaryText,...typography.body,fontWeight:'600'},version:{color:colors.mutedText,...typography.metadata,marginTop:32,textAlign:'center'},
});
