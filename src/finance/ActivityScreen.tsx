import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radii, typography } from '../design/tokens';
import { formatMoney } from '../domain/money';
import { matchesTransactionSearch, type TransactionInput } from '../domain/transactions';
import { openDatabase } from '../database/client';
import { listTransactions } from '../database/transactions';
import { listCategories, type Category } from '../database/categories';
import { CenteredState, Screen } from '../ui/primitives';
import { BottomTabBar } from '../navigation/NavigationShell';
import { AppIcon, categoryIconName, type IconName } from '../ui/Icon';
import { ActivityLoadingSkeleton } from '../ui/loading';

type Filter = 'all' | 'expense' | 'income' | 'transfer';

function transactionGlyph(transaction: TransactionInput, categories: Category[]): IconName {
  if (transaction.type === 'income') return 'arrow-down-left';
  if (transaction.type === 'transfer') return 'repeat';
  const category = categories.find((item) => item.id === transaction.categoryId)?.name;
  return categoryIconName(category);
}

export function ActivityScreen({ ownerUserId, onBack, onSelect, onCategorySelect, onTabChange }: { ownerUserId: string; onBack?: () => void; onSelect?: (transaction: TransactionInput) => void; onCategorySelect?: (categoryId: string) => void; onTabChange?: (tab: import('../navigation/routes').Tab) => void }) {
  const [transactions, setTransactions] = useState<TransactionInput[] | null>(null);
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    let active = true;
    void openDatabase().then(async (db) => Promise.all([listTransactions(db, ownerUserId), listCategories(db, ownerUserId as never)])).then(([items, nextCategories]) => { if (active) { setTransactions(items); setCategories(nextCategories); } }).catch(() => { if (active) { setTransactions([]); setCategories([]); } });
    return () => { active = false; };
  }, [ownerUserId]);

  const visible = useMemo(() => (transactions ?? [])
    .filter((transaction) => transaction.status === 'confirmed' && (filter === 'all' || transaction.type === filter) && matchesTransactionSearch(transaction, query))
    .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt)), [transactions, filter, query]);

  const groups = useMemo(() => visible.reduce<Record<string, TransactionInput[]>>((result, transaction) => {
    const key = new Date(transaction.occurredAt).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    (result[key] ??= []).push(transaction);
    return result;
  }, {}), [visible]);

  if (!transactions || !categories) return <Screen style={styles.screen}><ActivityLoadingSkeleton /></Screen>;

  return <Screen style={styles.screen}>
    <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View><Text style={styles.title}>Activity</Text><Text style={styles.subtitle}>Your transactions, all in one place.</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel={searchOpen ? 'Close transaction search' : 'Search transactions'} accessibilityState={{ expanded: searchOpen }} onPress={() => { setSearchOpen((value) => !value); setQuery(''); }} style={styles.searchButton}><AppIcon name="search" size={18} color={colors.primaryText} /></Pressable>
      </View>
      {searchOpen ? <View style={styles.searchWrap}><AppIcon name="search" size={17} color={colors.mutedText} /><TextInput accessibilityLabel="Search activity" autoFocus placeholder="Search transactions" placeholderTextColor={colors.mutedText} onChangeText={setQuery} style={styles.search} value={query} /><Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery('')}><AppIcon name="x" size={17} color={colors.secondaryText} /></Pressable></View> : null}
      <ScrollView horizontal style={styles.filterScroll} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{(['all', 'expense', 'income', 'transfer'] as const).map((value) => <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected: filter === value }} onPress={() => setFilter(value)} style={[styles.chip, filter === value && styles.selectedChip]}><Text style={[styles.chipText, filter === value && styles.selectedChipText]}>{value === 'all' ? 'All' : value === 'expense' ? 'Expenses' : value === 'income' ? 'Income' : 'Transfers'}</Text></Pressable>)}</ScrollView>
      {visible.length === 0 ? <CenteredState title={transactions.length ? 'No matching transactions' : 'No activity yet'} description={transactions.length ? 'Try another search or filter.' : 'Add your first transaction to start tracking.'} /> : <View style={styles.list}>{Object.entries(groups).map(([date, items]) => <View key={date}>
        <Text style={styles.group}>{date}</Text>
        {items.map((transaction) => {
          const categoryName = categories.find((category) => category.id === transaction.categoryId)?.name;
          const label = categoryName ?? (transaction.type === 'income' ? 'Income' : transaction.type === 'transfer' ? 'Transfer' : 'Expense');
          const time = new Date(transaction.occurredAt).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
          const amount = `${transaction.type === 'expense' ? '−' : transaction.type === 'income' ? '+' : ''}${formatMoney(transaction.money)}`;
          return <Pressable accessibilityRole="button" accessibilityLabel={`${label}, ${transaction.type}, ${time}, ${amount}`} key={transaction.id} onPress={() => onSelect?.(transaction)} style={styles.row}>
            <View style={styles.transactionIcon}><AppIcon name={transactionGlyph(transaction, categories)} size={18} color={colors.primaryText} /></View>
            <Pressable accessibilityRole="button" accessibilityLabel={`Open category ${categoryName ?? transaction.type}`} disabled={!transaction.categoryId} onPress={(event) => { event.stopPropagation(); if (transaction.categoryId) onCategorySelect?.(transaction.categoryId); }} style={styles.copy}><Text style={styles.name}>{label}</Text><Text style={styles.metadata}>{time}</Text></Pressable>
            <Text style={[styles.amount, transaction.type === 'income' && styles.income]}>{amount}</Text>
          </Pressable>;
        })}
      </View>)}</View>}
    </ScrollView>
    <BottomTabBar activeTab="activity" onTabChange={onTabChange} />
  </Screen>;
}

const styles = StyleSheet.create({
 screen:{paddingHorizontal:20,paddingTop:14,paddingBottom:0},
 content:{flexGrow:1,paddingBottom:20},
 header:{alignItems:'center',flexDirection:'row',justifyContent:'space-between',marginBottom:18},
 title:{color:colors.primaryText,...typography.section,fontSize:23},
 subtitle:{color:colors.mutedText,...typography.metadata,marginTop:4},
 searchButton:{alignItems:'center',backgroundColor:colors.elevated,borderColor:colors.border,borderRadius:20,borderWidth:1,height:38,justifyContent:'center',width:38},
 searchWrap:{alignItems:'center',backgroundColor:colors.surface,borderColor:colors.border,borderRadius:12,borderWidth:1,flexDirection:'row',marginBottom:14,minHeight:46,paddingHorizontal:12},

 search:{color:colors.primaryText,...typography.body,flex:1,minHeight:44,paddingVertical:0},
 filterScroll:{flexGrow:0,flexShrink:0,height:48},
 filters:{alignItems:'center',gap:8,paddingBottom:0},
 chip:{borderColor:colors.border,borderRadius:radii.pill,borderWidth:1,paddingHorizontal:14,paddingVertical:7},
 selectedChip:{backgroundColor:colors.primaryText,borderColor:colors.primaryText},
 chipText:{color:colors.secondaryText,...typography.metadata,textTransform:'capitalize'},
 selectedChipText:{color:colors.background,fontWeight:'600'},
 list:{gap:20},
 group:{color:colors.secondaryText,...typography.label,marginBottom:8},
 row:{alignItems:'center',borderBottomColor:colors.border,borderBottomWidth:StyleSheet.hairlineWidth,flexDirection:'row',minHeight:66,paddingVertical:10},
 transactionIcon:{alignItems:'center',backgroundColor:colors.elevated,borderRadius:22,height:42,justifyContent:'center',width:42},
 copy:{flex:1,marginLeft:12},
 name:{color:colors.primaryText,...typography.body,fontSize:14,textTransform:'capitalize'},
 metadata:{color:colors.mutedText,...typography.metadata,marginTop:3},
 amount:{color:colors.primaryText,...typography.body,fontSize:14,fontWeight:'500'},
 income:{color:colors.positive},
});
