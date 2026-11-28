import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, spacing, typography } from "../design/tokens";
import { formatMoney } from "../domain/money";
import type { TransactionInput } from "../domain/transactions";
import { openDatabase } from "../database/client";
import { listTransactions, updateTransaction } from "../database/transactions";
import { CenteredState, PrimaryButton, Screen } from "../ui/primitives";

export function PendingReviewScreen({ ownerUserId, onBack, onEdit }: { ownerUserId: string; onBack?: () => void; onEdit?: (transaction: TransactionInput) => void }) {
  const [pending,setPending]=useState<TransactionInput[]|null>(null);
  const [working,setWorking]=useState(false);
  const [error,setError]=useState<string|null>(null);
  async function refresh(){const db=await openDatabase();setPending((await listTransactions(db,ownerUserId)).filter(item=>item.status==="pending"));}
  useEffect(()=>{let active=true;void refresh().catch(()=>{if(active)setPending([]);});return()=>{active=false;};},[ownerUserId]);
  async function decide(transaction:TransactionInput,status:"confirmed"|"ignored"){
    setWorking(true);setError(null);
    try{const db=await openDatabase();await updateTransaction(db,ownerUserId,{...transaction,status});await refresh();}
    catch(cause){setError(cause instanceof Error?cause.message:"Could not update this transaction");}
    finally{setWorking(false);}
  }
  if(!pending)return <Screen><CenteredState loading title="Loading pending transactions"/></Screen>;
  const transaction=pending[0];
  return <Screen style={styles.screen}>
    <Pressable accessibilityRole="button" onPress={onBack} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
    {transaction?(
      <View style={styles.content}>
        <Text style={styles.title}>Transaction pending</Text>
        <View style={styles.transactionCard}>
          <View style={styles.merchantIcon}><Text style={styles.merchantGlyph}>₹</Text></View>
          <Text style={styles.merchant}>{transaction.categoryId??(transaction.type==="expense"?"Expense":"Income")}</Text>
          <Text style={styles.amount}>{formatMoney(transaction.money)}</Text>
          <Text style={styles.date}> {new Date(transaction.occurredAt).toLocaleString("en-IN",{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}</Text>
        </View>
        <Text style={styles.question}>Do you want to add this transaction?</Text>
        <Text style={styles.counter}>{pending.length} transaction{pending.length===1?"":"s"} waiting for your review</Text>
        {error?<Text style={styles.error}>{error}</Text>:null}
        <PrimaryButton disabled={working} onPress={()=>void decide(transaction,"confirmed")}>{working?"Saving…":"Approve"}</PrimaryButton>
        <Pressable accessibilityRole="button" disabled={working} onPress={()=>void decide(transaction,"ignored")} style={styles.ignore}><Text style={styles.ignoreText}>Ignore</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={()=>onEdit?.(transaction)} style={styles.edit}><Text style={styles.editText}>Edit details</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={()=>Alert.alert("Report transaction","This transaction can be flagged for correction. No report has been sent yet.",[{text:"Close",style:"cancel"}])}><Text style={styles.report}>Report</Text></Pressable>
      </View>
    ):<CenteredState title="You're all caught up" description="There are no transactions waiting for review." action={<PrimaryButton onPress={onBack}>Back to Scout</PrimaryButton>}/>}
  </Screen>;
}
const styles=StyleSheet.create({
 screen:{paddingHorizontal:20,paddingTop:10,paddingBottom:20},
 back:{height:42,justifyContent:"center"},backText:{color:colors.primaryText,fontSize:28},
 content:{flex:1,justifyContent:"center",gap:spacing.sm},
 title:{color:colors.primaryText,...typography.section,fontSize:20,textAlign:"center",marginBottom:18},
 transactionCard:{alignItems:"center",backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:18,borderWidth:1,paddingHorizontal:20,paddingVertical:26},
 merchantIcon:{alignItems:"center",backgroundColor:"#292929",borderRadius:22,height:52,justifyContent:"center",marginBottom:14,width:52},
 merchantGlyph:{color:colors.primaryText,fontSize:22},
 merchant:{color:colors.secondaryText,...typography.body,fontSize:14},
 amount:{color:colors.primaryText,fontSize:26,fontWeight:"600",marginTop:4},
 date:{color:colors.mutedText,...typography.metadata,marginTop:3},
 question:{color:colors.secondaryText,...typography.body,fontSize:14,lineHeight:21,marginTop:10,textAlign:"center"},
 counter:{color:colors.mutedText,...typography.metadata,textAlign:"center",marginBottom:10},
 ignore:{alignItems:"center",backgroundColor:colors.background,borderColor:colors.border,borderRadius:radii.md,borderWidth:1,justifyContent:"center",minHeight:48},
 ignoreText:{color:colors.primaryText,...typography.button,fontSize:14},
 edit:{alignItems:"center",padding:8},editText:{color:colors.secondaryText,...typography.metadata},
 report:{color:colors.mutedText,...typography.metadata,padding:8,textAlign:"center"},
 error:{color:colors.danger,...typography.metadata,textAlign:"center"},
});