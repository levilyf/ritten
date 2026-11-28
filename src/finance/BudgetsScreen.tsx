import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../design/tokens';
import { formatMoney } from '../domain/money';
import { calculateBudgetSpent } from '../domain/budgetProgress';
import type { TransactionInput } from '../domain/transactions';
import { listBudgets, type StoredBudget } from '../database/budgets';
import { listTransactions } from '../database/transactions';
import { openDatabase } from '../database/client';
import { CenteredState, Screen } from '../ui/primitives';
import { BottomTabBar } from '../navigation/NavigationShell';

export function BudgetsScreen({ ownerUserId, onBack, onSelect, onTabChange }: { ownerUserId: string; onBack?: () => void; onSelect?: (budget: StoredBudget) => void; onTabChange?: (tab: import('../navigation/routes').Tab) => void }) {
  const [budgets, setBudgets] = useState<StoredBudget[] | null>(null);
  const [transactions, setTransactions] = useState<TransactionInput[] | null>(null);
  useEffect(() => {
    let active = true;
    void openDatabase().then(async db => {
      const [nextBudgets,nextTransactions]=await Promise.all([listBudgets(db,ownerUserId),listTransactions(db,ownerUserId)]);
      if(active){setBudgets(nextBudgets);setTransactions(nextTransactions);}
    }).catch(()=>{if(active){setBudgets([]);setTransactions([]);}});
    return ()=>{active=false;};
  },[ownerUserId]);

  const monthly = useMemo(()=> (budgets??[]).filter(item=>item.period==='monthly'&&item.currency==='INR'),[budgets]);
  const total = monthly.reduce((sum,item)=>sum+item.amountMinor,0);
  const spent = monthly.reduce((sum,item)=>sum+calculateBudgetSpent(transactions??[],item),0);
  const remaining = Math.max(0,total-spent);
  const progress = total>0?Math.min(1,spent/total):0;

  if(!budgets||!transactions) return <Screen><CenteredState loading title="Loading budgets" /></Screen>;
  return <Screen style={styles.screen}>
    <View style={styles.header}><Text style={styles.title}>Budgets</Text><Pressable accessibilityRole="button" onPress={onBack}><Text style={styles.more}>•••</Text></Pressable></View>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {monthly.length ? <>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Monthly Budget</Text>
          <Text style={styles.total}>{formatMoney({amountMinor:total as never,currency:'INR'})}</Text>
          <View style={styles.track}><View style={[styles.fill,{width:`${progress*100}%`}]} /></View>
          <View style={styles.summaryFooter}><Text style={styles.remaining}>{formatMoney({amountMinor:remaining as never,currency:'INR'})} left</Text><Text style={styles.percent}>{Math.round(progress*100)}%</Text></View>
        </View>
        <View style={styles.sectionHeader}><Text style={styles.section}>Categories</Text><Text style={styles.viewAll}>View all →</Text></View>
        <View style={styles.categoryList}>
          {monthly.map((budget,index)=>{
            const categorySpent=calculateBudgetSpent(transactions,budget);
            const categoryProgress=Math.min(1,Math.max(0,categorySpent/Math.max(1,budget.amountMinor)));
            const icons=['◉','▣','◇','⌂','◌'];
            return <Pressable accessibilityRole="button" key={budget.id} onPress={()=>onSelect?.(budget)} style={[styles.categoryRow,index===monthly.length-1&&styles.lastRow]}>
              <View style={styles.categoryIcon}><Text style={styles.categoryGlyph}>{icons[index%icons.length]}</Text></View>
              <View style={styles.categoryCopy}><Text style={styles.categoryName}>{budget.name}</Text><Text style={styles.categoryMeta}>{formatMoney({amountMinor:categorySpent as never,currency:budget.currency})} / {formatMoney({amountMinor:budget.amountMinor as never,currency:budget.currency})}</Text></View>
              <View style={styles.categoryRight}><Text style={styles.categoryPercent}>{Math.round(categoryProgress*100)}%</Text><View style={styles.miniTrack}><View style={[styles.miniFill,{width:`${categoryProgress*100}%`}]} /></View></View>
            </Pressable>;
          })}
        </View>
      </> : <CenteredState title="No budgets yet" description="Create a budget to start tracking your spending." />}
    </ScrollView>
    <BottomTabBar activeTab="budgets" onTabChange={onTabChange} />
  </Screen>;
}
const styles=StyleSheet.create({
 screen:{paddingHorizontal:20,paddingTop:16,paddingBottom:8},
 header:{alignItems:'center',flexDirection:'row',justifyContent:'space-between',marginBottom:18},
 title:{color:colors.primaryText,...typography.section,fontSize:23},more:{color:colors.secondaryText,fontSize:20,letterSpacing:2},
 content:{flexGrow:1,paddingBottom:20},
 summaryCard:{backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:16,borderWidth:1,padding:16},
 summaryLabel:{color:colors.secondaryText,...typography.metadata,fontSize:12},
 total:{color:colors.primaryText,fontSize:29,lineHeight:36,fontWeight:'600',marginTop:3,marginBottom:12},
 track:{backgroundColor:'#444444',borderRadius:radii.pill,height:7,overflow:'hidden'},
 fill:{backgroundColor:'#D8D8D8',borderRadius:radii.pill,height:'100%'},
 summaryFooter:{alignItems:'center',flexDirection:'row',justifyContent:'space-between',marginTop:8},
 remaining:{color:colors.secondaryText,...typography.metadata},percent:{color:colors.primaryText,...typography.metadata},
 sectionHeader:{alignItems:'center',flexDirection:'row',justifyContent:'space-between',marginBottom:10,marginTop:26},
 section:{color:colors.primaryText,...typography.section,fontSize:17},viewAll:{color:colors.secondaryText,...typography.metadata},
 categoryList:{backgroundColor:colors.background},
 categoryRow:{alignItems:'center',flexDirection:'row',minHeight:66,paddingVertical:8},
 lastRow:{borderBottomWidth:0},
 categoryIcon:{alignItems:'center',backgroundColor:colors.elevated,borderRadius:22,height:40,justifyContent:'center',width:40},
 categoryGlyph:{color:colors.primaryText,fontSize:17},
 categoryCopy:{flex:1,marginLeft:11},
 categoryName:{color:colors.primaryText,...typography.body,fontSize:13,fontWeight:'500'},
 categoryMeta:{color:colors.mutedText,...typography.metadata,fontSize:10,marginTop:3},
 categoryRight:{alignItems:'flex-end',width:76},
 categoryPercent:{color:colors.secondaryText,...typography.metadata,fontSize:10,marginBottom:5},
 miniTrack:{backgroundColor:colors.border,borderRadius:radii.pill,height:4,overflow:'hidden',width:72},
 miniFill:{backgroundColor:'#BFBFBF',height:'100%'},
});