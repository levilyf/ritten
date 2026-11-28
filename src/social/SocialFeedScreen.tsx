import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../design/tokens";
import { Screen } from "../ui/primitives";

export function SocialFeedScreen({ onDiscover }: { onDiscover?: () => void }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showSample] = useState(__DEV__);
  return (
    <Screen style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.wordmark}>scout.</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Create post" onPress={onDiscover} style={styles.add}><Text style={styles.addText}>＋</Text></Pressable>
      </View>
      {showSample ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.feed}>
          <View style={styles.postHeader}>
            <View style={styles.avatar}><Text style={styles.avatarText}>r</Text></View>
            <View style={styles.author}><Text style={styles.name}>rohan</Text><Text style={styles.meta}>@rohan · 12 min ago</Text></View>
            <Text style={styles.more}>•••</Text>
          </View>
          <Text style={styles.caption}>Finally got the headphones I've wanted.</Text>
          <View style={styles.media}>
            <View style={styles.headphoneBand} />
            <View style={styles.headphoneLeft} />
            <View style={styles.headphoneRight} />
            <Text style={styles.mediaLabel}>HEADPHONES</Text>
          </View>
          <View style={styles.postMeta}><Text style={styles.category}>Shopping · Purchase shared by Rohan</Text><Text style={styles.amount}>₹8,999</Text></View>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" onPress={()=>setLiked(!liked)} style={styles.action}><Text style={[styles.actionGlyph,liked&&styles.liked]}>{liked?"♥":"♡"}</Text><Text style={styles.actionText}>{liked?"25":"24"}</Text></Pressable>
            <Pressable accessibilityRole="button" onPress={onDiscover} style={styles.action}><Text style={styles.actionGlyph}>▢</Text><Text style={styles.actionText}>6</Text></Pressable>
            <View style={styles.actionSpacer} />
            <Pressable accessibilityRole="button" accessibilityLabel={saved?"Remove bookmark":"Save post"} onPress={()=>setSaved(!saved)}><Text style={[styles.bookmark,saved&&styles.liked]}>{saved?"▣":"♧"}</Text></Pressable>
          </View>
          <Text style={styles.devNote}>Sample post shown in development preview only.</Text>
        </ScrollView>
      ) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><Text style={styles.emptyGlyph}>♧</Text></View>
          <Text style={styles.emptyTitle}>Your feed starts here.</Text>
          <Text style={styles.emptyDescription}>Add friends to see the moments and milestones they choose to share.</Text>
          <Pressable accessibilityRole="button" onPress={onDiscover} style={styles.findButton}><Text style={styles.findButtonText}>Find people</Text></Pressable>
        </View>
      )}
    </Screen>
  );
}
const styles=StyleSheet.create({
 screen:{paddingHorizontal:20,paddingTop:14,paddingBottom:0},
 header:{alignItems:"center",flexDirection:"row",justifyContent:"space-between",marginBottom:18},
 wordmark:{color:colors.primaryText,fontSize:21,fontWeight:"700",letterSpacing:-0.8},
 add:{alignItems:"center",backgroundColor:colors.elevated,borderRadius:18,height:36,justifyContent:"center",width:36},
 addText:{color:colors.primaryText,fontSize:22,lineHeight:24},
 feed:{paddingBottom:20},
 postHeader:{alignItems:"center",flexDirection:"row",marginBottom:12},
 avatar:{alignItems:"center",backgroundColor:"#D6D6D6",borderRadius:18,height:36,justifyContent:"center",width:36},
 avatarText:{color:"#111111",fontSize:18,fontWeight:"700"},
 author:{flex:1,marginLeft:10},
 name:{color:colors.primaryText,...typography.body,fontSize:13,fontWeight:"600"},
 meta:{color:colors.mutedText,...typography.metadata,fontSize:10,marginTop:1},
 more:{color:colors.secondaryText,fontSize:18,letterSpacing:1},
 caption:{color:colors.primaryText,...typography.body,fontSize:14,lineHeight:21,marginBottom:12},
 media:{alignItems:"center",backgroundColor:"#171717",borderColor:colors.border,borderRadius:13,borderWidth:1,height:260,justifyContent:"center",overflow:"hidden",position:"relative"},
 headphoneBand:{borderColor:"#777777",borderRadius:100,borderWidth:13,borderBottomColor:"transparent",height:168,position:"absolute",top:27,width:188},
 headphoneLeft:{backgroundColor:"#090909",borderColor:"#666666",borderRadius:14,borderWidth:3,height:100,left:"25%",position:"absolute",top:112,width:43},
 headphoneRight:{backgroundColor:"#090909",borderColor:"#666666",borderRadius:14,borderWidth:3,height:100,position:"absolute",right:"25%",top:112,width:43},
 mediaLabel:{color:"#777777",fontSize:9,letterSpacing:4,position:"absolute",bottom:15},
 postMeta:{alignItems:"center",flexDirection:"row",justifyContent:"space-between",marginTop:10},
 category:{color:colors.secondaryText,...typography.metadata,fontSize:10},
 amount:{color:colors.primaryText,...typography.body,fontSize:12,fontWeight:"600"},
 actions:{alignItems:"center",borderBottomColor:colors.border,borderBottomWidth:StyleSheet.hairlineWidth,flexDirection:"row",gap:18,marginTop:12,paddingBottom:12},
 action:{alignItems:"center",flexDirection:"row",gap:5},
 actionGlyph:{color:colors.primaryText,fontSize:19},
 actionText:{color:colors.secondaryText,...typography.metadata},
 actionSpacer:{flex:1},
 bookmark:{color:colors.primaryText,fontSize:18},
 liked:{color:"#D56B6B"},
 devNote:{color:colors.mutedText,...typography.metadata,fontSize:9,marginTop:10,textAlign:"center"},
 empty:{alignItems:"center",flex:1,justifyContent:"center",paddingHorizontal:24},
 emptyIcon:{alignItems:"center",backgroundColor:colors.elevated,borderRadius:36,height:72,justifyContent:"center",marginBottom:20,width:72},
 emptyGlyph:{color:colors.secondaryText,fontSize:30},
 emptyTitle:{color:colors.primaryText,...typography.section,fontSize:19},
 emptyDescription:{color:colors.secondaryText,...typography.body,fontSize:14,lineHeight:21,marginTop:8,textAlign:"center"},
 findButton:{backgroundColor:colors.primaryText,borderRadius:radii.md,marginTop:22,minWidth:150,paddingHorizontal:20,paddingVertical:12},
 findButtonText:{color:colors.background,...typography.button,fontSize:14},
});