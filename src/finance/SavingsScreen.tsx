import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../design/tokens";
import { formatMoney, parseDisplayAmount } from "../domain/money";
import { asEntityId } from "../domain/types";
import { openDatabase } from "../database/client";
import { addSavingsContribution, createSavingsGoal, listSavingsGoals, type SavingsGoal } from "../database/savingsGoals";
import { CenteredState, Field, PrimaryButton, Screen } from "../ui/primitives";
import { BottomTabBar } from "../navigation/NavigationShell";
import type { Tab } from "../navigation/routes";

export function SavingsScreen({ ownerUserId, onBack, onTabChange }: { ownerUserId: string; onBack?: () => void; onTabChange?: (tab: Tab) => void }) {
  const [goals, setGoals] = useState<SavingsGoal[] | null>(null);
  const [mode, setMode] = useState<"create" | "contribute" | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const db = await openDatabase();
    setGoals(await listSavingsGoals(db, ownerUserId));
  }
  useEffect(() => { let active=true; void refresh().catch(()=>{if(active)setGoals([]);}); return ()=>{active=false;}; },[ownerUserId]);

  const savedTotal = useMemo(()=> (goals??[]).filter(goal=>goal.currency==="INR").reduce((sum,goal)=>sum+goal.savedAmountMinor,0),[goals]);

  async function submit() {
    setError(null);setSaving(true);
    try {
      const db=await openDatabase();
      if(mode==="create"){
        const targetAmountMinor=parseDisplayAmount(target);
        await createSavingsGoal(db,{id:asEntityId("goal-"+Date.now()),ownerUserId:asEntityId(ownerUserId),name,targetAmountMinor,savedAmountMinor:0,currency:"INR",targetDate:null});
      } else if(mode==="contribute"&&selectedGoal){
        await addSavingsContribution(db,ownerUserId,selectedGoal.id,parseDisplayAmount(amount));
      }
      setMode(null);setName("");setTarget("");setAmount("");setSelectedGoal(null);
      await refresh();
    } catch(cause){setError(cause instanceof Error?cause.message:"Could not save this change");}
    finally{setSaving(false);}
  }

  if(!goals)return <Screen><CenteredState loading title="Loading savings" /></Screen>;
  return <Screen style={styles.screen}>
    <View style={styles.header}><Pressable onPress={onBack} accessibilityRole="button"><Text style={styles.back}>‹</Text></Pressable><Text style={styles.title}>Savings</Text><View style={styles.headerSpacer}/><Text style={styles.bell}>♧</Text></View>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {mode ? (
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>{mode==="create"?"New goal":"Add savings"}</Text>
          {mode==="create" ? <><Field label="Goal name" placeholder="Europe Trip" value={name} onChangeText={setName}/><Field label="Target amount (INR)" placeholder="150000" keyboardType="decimal-pad" value={target} onChangeText={setTarget}/></> : <><Text style={styles.formDescription}>{selectedGoal?.name}</Text><Field label="Contribution amount (INR)" placeholder="5000" keyboardType="decimal-pad" value={amount} onChangeText={setAmount}/></>}
          {error?<Text style={styles.error}>{error}</Text>:null}
          <PrimaryButton disabled={saving} onPress={submit}>{saving?"Saving…":mode==="create"?"Create goal":"Add contribution"}</PrimaryButton>
          <Pressable onPress={()=>{setMode(null);setError(null);}} style={styles.cancel}><Text style={styles.cancelText}>Cancel</Text></Pressable>
        </View>
      ) : (
        <>
          {goals.length ? goals.map(goal=>{
            const progress=Math.min(1,Math.max(0,goal.savedAmountMinor/Math.max(1,goal.targetAmountMinor)));
            return <View key={goal.id} style={styles.goalCard}>
              <View style={styles.goalTop}><Text style={styles.goalName}>{goal.name}</Text><Text style={styles.goalEmoji}>↗</Text></View>
              <Text style={styles.goalTarget}>{formatMoney({amountMinor:goal.targetAmountMinor as never,currency:goal.currency})}<Text style={styles.goalSaved}> / {formatMoney({amountMinor:goal.savedAmountMinor as never,currency:goal.currency})}</Text></Text>
              <View style={styles.track}><View style={[styles.fill,{width:(progress*100)+"%"}]}/></View>
              <View style={styles.goalFooter}><Text style={styles.goalPercent}>{Math.round(progress*100)}% saved</Text><Pressable onPress={()=>{setSelectedGoal(goal);setMode("contribute");}}><Text style={styles.contribute}>+ Add money</Text></Pressable></View>
            </View>;
          }) : <CenteredState title="Start saving for something" description="Create a goal and track your progress here." />}
          <Pressable accessibilityRole="button" onPress={()=>setMode("create")} style={styles.newGoal}><Text style={styles.plus}>＋</Text><Text style={styles.newGoalText}>New Goal</Text></Pressable>
          <View style={styles.totalCard}><Text style={styles.totalLabel}>Your Savings</Text><Text style={styles.total}>{formatMoney({amountMinor:savedTotal as never,currency:"INR"})}</Text><Text style={styles.totalMeta}>Across your INR savings goals</Text><View style={styles.sparkline}><View style={styles.sparkSegment}/><View style={styles.sparkSegmentTwo}/><View style={styles.sparkSegmentThree}/></View></View>
        </>
      )}
    </ScrollView>
    <BottomTabBar activeTab="home" onTabChange={onTabChange}/>
  </Screen>;
}
const styles=StyleSheet.create({
 screen:{paddingHorizontal:20,paddingTop:12,paddingBottom:0},
 header:{alignItems:"center",flexDirection:"row",gap:12,marginBottom:18},
 back:{color:colors.primaryText,fontSize:28,lineHeight:32,width:18},
 title:{color:colors.primaryText,...typography.section,fontSize:22},
 headerSpacer:{flex:1},bell:{color:colors.primaryText,fontSize:20},
 content:{flexGrow:1,paddingBottom:18},
 goalCard:{backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:16,borderWidth:1,marginBottom:12,padding:16},
 goalTop:{alignItems:"center",flexDirection:"row",justifyContent:"space-between"},
 goalName:{color:colors.primaryText,...typography.body,fontWeight:"600"},
 goalEmoji:{color:colors.secondaryText,fontSize:18},
 goalTarget:{color:colors.primaryText,fontSize:22,fontWeight:"600",marginTop:9},
 goalSaved:{color:colors.secondaryText,fontSize:13,fontWeight:"400"},
 track:{backgroundColor:"#454545",borderRadius:radii.pill,height:7,marginTop:14,overflow:"hidden"},
 fill:{backgroundColor:"#D8D8D8",height:"100%"},
 goalFooter:{alignItems:"center",flexDirection:"row",justifyContent:"space-between",marginTop:9},
 goalPercent:{color:colors.secondaryText,...typography.metadata},
 contribute:{color:colors.primaryText,...typography.metadata,fontWeight:"600"},
 newGoal:{alignItems:"center",backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:12,borderWidth:1,flexDirection:"row",justifyContent:"center",marginTop:2,minHeight:48},
 plus:{color:colors.primaryText,fontSize:20,marginRight:8},newGoalText:{color:colors.primaryText,...typography.body,fontSize:13,fontWeight:"600"},
 totalCard:{backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:16,borderWidth:1,marginTop:18,minHeight:154,overflow:"hidden",padding:16},
 totalLabel:{color:colors.secondaryText,...typography.metadata},
 total:{color:colors.primaryText,fontSize:25,fontWeight:"600",marginTop:8},
 totalMeta:{color:colors.positive,...typography.metadata,marginTop:4},
 sparkline:{borderBottomColor:colors.border,borderBottomWidth:1,borderTopColor:colors.border,borderTopWidth:1,height:32,marginTop:15,position:"relative"},
 sparkSegment:{backgroundColor:"#AFAFAF",height:1,left:0,position:"absolute",top:20,transform:[{rotate:"-13deg"}],width:"34%"},
 sparkSegmentTwo:{backgroundColor:"#AFAFAF",height:1,left:"33%",position:"absolute",top:15,transform:[{rotate:"9deg"}],width:"33%"},
 sparkSegmentThree:{backgroundColor:"#AFAFAF",height:1,left:"65%",position:"absolute",top:8,transform:[{rotate:"-8deg"}],width:"35%"},
 formCard:{backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:16,borderWidth:1,gap:8,padding:16},
 formTitle:{color:colors.primaryText,...typography.section,fontSize:18},
 formDescription:{color:colors.secondaryText,...typography.body},
 cancel:{alignItems:"center",padding:10},cancelText:{color:colors.secondaryText,...typography.body,fontSize:13},
 error:{color:colors.danger,...typography.metadata},
});