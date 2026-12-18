import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, TouchableOpacity, ScrollView, TextInput,
  StyleSheet, StatusBar, Alert, Switch
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const GREEN = "#B7F36B";
const DARK = "#101B2D";
const MUTED = "#8A929D";
const BG = "#F5F7F4";
const WHITE = "#FFFFFF";
const money = (n) => `${Number(n || 0).toLocaleString("en-US")} RWF`;

const initialPayments = [
  { id: "1", title: "Electricity", recipient: "REG / Power", amount: 8500, date: "Jan 20, 2027", frequency: "Monthly", status: "Scheduled", icon: "flash-outline" },
  { id: "2", title: "Home internet", recipient: "CanalBox", amount: 18000, date: "Jan 24, 2027", frequency: "Monthly", status: "Scheduled", icon: "wifi-outline" },
  { id: "3", title: "Rent", recipient: "Jean Mugabo", amount: 12000, date: "Jan 7, 2027", frequency: "Monthly", status: "Scheduled", icon: "home-outline" },
];

function PrimaryButton({ title, onPress, icon = "arrow-forward", dark = false }) {
  return <TouchableOpacity onPress={onPress} style={[styles.primaryButton, dark && { backgroundColor: DARK }]}>
    <Text style={[styles.primaryButtonText, dark && { color: WHITE }]}>{title}</Text>
    <Ionicons name={icon} size={18} color={dark ? WHITE : DARK} />
  </TouchableOpacity>;
}
function SectionTitle({ title, action, onAction }) {
  return <View style={styles.sectionHead}><Text style={styles.sectionTitle}>{title}</Text>{action ? <TouchableOpacity onPress={onAction}><Text style={styles.link}>{action}</Text></TouchableOpacity> : null}</View>;
}
function Card({ children, style }) { return <View style={[styles.card, style]}>{children}</View>; }
function Label({ children }) { return <Text style={styles.label}>{children}</Text>; }
function Field({ label, value, onChangeText, placeholder, keyboardType }) {
  return <View style={{ marginBottom: 15 }}><Label>{label}</Label><TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#A5ACB4" keyboardType={keyboardType} style={styles.input}/></View>;
}

export default function App() {
  const [tab, setTab] = useState("Home");
  const [payments, setPayments] = useState(initialPayments);
  const [screen, setScreen] = useState("main");
  const [recipient, setRecipient] = useState("Jean Mugabo");
  const [amount, setAmount] = useState("12000");
  const [date, setDate] = useState("January 7, 2027");
  const [frequency, setFrequency] = useState("Monthly");
  const [note, setNote] = useState("Monthly rent");
  const [autoPay, setAutoPay] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const total = useMemo(() => payments.reduce((sum, p) => sum + p.amount, 0), [payments]);

  const createPayment = () => {
    if (!recipient.trim() || !amount || Number(amount) <= 0) {
      Alert.alert("Check payment details", "Enter a recipient and a valid amount.");
      return;
    }
    setScreen("review");
  };
  const confirmPayment = () => {
    const p = {
      id: String(Date.now()), title: note || "Scheduled payment", recipient,
      amount: Number(amount), date, frequency, status: "Scheduled", icon: "calendar-outline"
    };
    setPayments([p, ...payments]);
    setSelectedPayment(p);
    setScreen("success");
  };
  const openCreate = () => { setScreen("main"); setTab("Create"); };
  const goMain = (next) => { setScreen("main"); setTab(next); };

  const Header = ({ title, subtitle, right }) => (
    <View style={styles.header}>
      <View><Text style={styles.eyebrow}>PAYFLOW</Text><Text style={styles.heading}>{title}</Text>{subtitle ? <Text style={styles.subheading}>{subtitle}</Text> : null}</View>
      {right || <TouchableOpacity style={styles.roundIcon}><Ionicons name="notifications-outline" size={20} color={DARK}/></TouchableOpacity>}
    </View>
  );

  const PaymentRow = ({ item, onPress }) => (
    <TouchableOpacity style={styles.paymentRow} onPress={onPress}>
      <View style={styles.paymentIcon}><Ionicons name={item.icon || "card-outline"} size={19} color={DARK}/></View>
      <View style={{ flex: 1 }}><Text style={styles.rowTitle}>{item.title}</Text><Text style={styles.rowSub}>{item.recipient} · {item.date}</Text></View>
      <View style={{ alignItems: "flex-end" }}><Text style={styles.rowAmount}>{money(item.amount)}</Text><Text style={styles.rowSub}>{item.frequency}</Text></View>
    </TouchableOpacity>
  );

  const Home = () => <ScrollView contentContainerStyle={styles.page}>
    <Header title="Hi, Aline." subtitle="Your payments are under control."/>
    <Card style={styles.balanceCard}>
      <View style={styles.cardTop}><Text style={styles.inverseSmall}>NEXT AUTO-PAYMENT</Text><View style={styles.pill}><Text style={styles.pillText}>IN 20 DAYS</Text></View></View>
      <Text style={styles.balance}>{money(12000)}</Text><Text style={styles.inverseSmall}>Rent · Jean Mugabo</Text>
      <View style={styles.balanceBottom}><Text style={styles.inverseSmall}>Due January 7, 2027</Text><View style={styles.checkCircle}><Ionicons name="checkmark" size={16} color={DARK}/></View></View>
    </Card>
    <PrimaryButton title="Schedule a payment" onPress={openCreate} icon="add"/>
    <SectionTitle title="Coming up" action="View schedule" onAction={() => goMain("Schedule")}/>
    {payments.slice(0, 3).map(p => <PaymentRow key={p.id} item={p} onPress={() => { setSelectedPayment(p); setScreen("details"); }}/>)}
    <View style={styles.summaryStrip}><Ionicons name="shield-checkmark-outline" size={18} color="#4B7A25"/><Text style={styles.summaryText}>Your scheduled payments are protected.</Text></View>
    <View style={styles.statsRow}><Card style={styles.statCard}><Text style={styles.muted}>Scheduled this month</Text><Text style={styles.statValue}>{money(total)}</Text></Card><Card style={styles.statCard}><Text style={styles.muted}>Active payments</Text><Text style={styles.statValue}>{payments.length}</Text></Card></View>
  </ScrollView>;

  const Schedule = () => <ScrollView contentContainerStyle={styles.page}>
    <Header title="Schedule" subtitle="Manage your upcoming payments."/>
    <Card><Text style={styles.sectionTitle}>January 2027</Text><View style={styles.weekRow}>{["M","T","W","T","F","S","S"].map((d,i)=><View key={i} style={styles.dayCell}><Text style={styles.muted}>{d}</Text><View style={[styles.dayNumber, i===3 && styles.dayActive]}><Text style={[styles.dayText, i===3 && { color: DARK }]}>{"4 5 6 7 8 9 10".split(" ")[i]}</Text></View></View>)}</View></Card>
    <Card style={styles.monthTotal}><Text style={styles.inverseSmall}>TOTAL SCHEDULED THIS MONTH</Text><Text style={styles.monthTotalValue}>{money(total)}</Text></Card>
    <SectionTitle title="Upcoming payments" action={`${payments.length} total`}/>
    {payments.map(p => <PaymentRow key={p.id} item={p} onPress={() => { setSelectedPayment(p); setScreen("details"); }}/>)}
    <PrimaryButton title="Schedule a payment" onPress={openCreate} icon="add"/>
  </ScrollView>;

  const Create = () => <ScrollView contentContainerStyle={styles.page}>
    <Header title="Create payment" subtitle="Set it up once. We'll take care of the rest."/>
    <Card>
      <Field label="RECIPIENT" value={recipient} onChangeText={setRecipient} placeholder="Name or phone number"/>
      <Field label="PAYMENT NAME / NOTE" value={note} onChangeText={setNote} placeholder="e.g. Monthly rent"/>
      <Field label="AMOUNT (RWF)" value={amount} onChangeText={setAmount} placeholder="12,000" keyboardType="numeric"/>
      <Label>WHEN SHOULD WE PAY?</Label>
      <View style={styles.choiceRow}>{["In 7 days","In 20 days","Choose date"].map((v,i)=><TouchableOpacity key={v} onPress={()=>setDate(i===0?"December 25, 2026":i===1?"January 7, 2027":"Choose a date")} style={[styles.choice, (i===1 && date==="January 7, 2027" || i===2 && date==="Choose a date") && styles.choiceActive]}><Text style={styles.choiceText}>{v}</Text></TouchableOpacity>)}</View>
      <Text style={styles.dateValue}><Ionicons name="calendar-outline" size={16}/>  {date}</Text>
      <Label>REPEAT</Label>
      <View style={styles.choiceRow}>{["One-time","Weekly","Monthly","Custom"].map(v=><TouchableOpacity key={v} onPress={()=>setFrequency(v)} style={[styles.choice,frequency===v && styles.choiceActive]}><Text style={styles.choiceText}>{v}</Text></TouchableOpacity>)}</View>
      <View style={styles.switchRow}><View style={{ flex: 1 }}><Text style={styles.rowTitle}>Automatic payment</Text><Text style={styles.rowSub}>Allow Payflow to execute on the scheduled date.</Text></View><Switch value={autoPay} onValueChange={setAutoPay} trackColor={{ true: GREEN }}/></View>
    </Card>
    <View style={styles.summaryStrip}><Ionicons name="information-circle-outline" size={18} color="#4B7A25"/><Text style={styles.summaryText}>You'll review and authorize the payment before it's scheduled.</Text></View>
    <PrimaryButton title="Review payment" onPress={createPayment}/>
  </ScrollView>;

  const Activity = () => <ScrollView contentContainerStyle={styles.page}>
    <Header title="Activity" subtitle="Your payment history in one place."/>
    <Card style={styles.balanceCard}><Text style={styles.inverseSmall}>TOTAL PAYMENTS SCHEDULED</Text><Text style={styles.balance}>{money(total)}</Text><Text style={styles.inverseSmall}>Across {payments.length} payment schedules</Text></Card>
    <View style={styles.filterRow}>{["All","Paid","Future"].map((v,i)=><View key={v} style={[styles.filterPill,i===0&&styles.choiceActive]}><Text style={styles.choiceText}>{v}</Text></View>)}</View>
    <SectionTitle title="Recent activity"/>
    {payments.map(p => <PaymentRow key={p.id} item={p} onPress={() => { setSelectedPayment(p); setScreen("details"); }}/>)}
  </ScrollView>;

  const Profile = () => <ScrollView contentContainerStyle={styles.page}>
    <Header title="Profile" subtitle="Manage your Payflow account."/>
    <Card style={styles.profileCard}><View style={styles.avatar}><Text style={styles.avatarText}>AU</Text></View><View style={{ flex: 1 }}><Text style={styles.profileName}>Aline Uwase</Text><Text style={styles.rowSub}>aline@example.com</Text></View><View style={styles.pill}><Text style={styles.pillText}>VERIFIED</Text></View></Card>
    <SectionTitle title="Payments"/>
    {["Payment methods","Notifications","Automatic payments"].map((v,i)=><TouchableOpacity style={styles.menuRow} key={v}><Ionicons name={["card-outline","notifications-outline","repeat-outline"][i]} size={20}/><Text style={styles.menuText}>{v}</Text><Ionicons name="chevron-forward" size={18} color={MUTED}/></TouchableOpacity>)}
    <SectionTitle title="Account"/>
    {["Personal information","Security","Help and support"].map((v,i)=><TouchableOpacity style={styles.menuRow} key={v}><Ionicons name={["person-outline","lock-closed-outline","help-circle-outline"][i]} size={20}/><Text style={styles.menuText}>{v}</Text><Ionicons name="chevron-forward" size={18} color={MUTED}/></TouchableOpacity>)}
  </ScrollView>;

  const Review = () => <ScrollView contentContainerStyle={styles.page}>
    <TouchableOpacity style={styles.backButton} onPress={()=>setScreen("main")}><Ionicons name="arrow-back" size={20}/><Text style={styles.backText}>Back</Text></TouchableOpacity>
    <Header title="Review payment" subtitle="Check the details before confirming." right={<View/>}/>
    <Card style={styles.balanceCard}><Text style={styles.inverseSmall}>PAYMENT AMOUNT</Text><Text style={styles.balance}>{money(amount)}</Text><Text style={styles.inverseSmall}>{note}</Text></Card>
    <Card><Text style={styles.sectionTitle}>Payment details</Text>
      {[["Recipient",recipient],["Payment date",date],["Frequency",frequency],["Payment type",autoPay?"Automatic":"Reminder only"],["Funding source","Payflow wallet"]].map(([a,b])=><View key={a} style={styles.detailRow}><Text style={styles.rowSub}>{a}</Text><Text style={styles.detailValue}>{b}</Text></View>)}
    </Card>
    <View style={styles.summaryStrip}><Ionicons name="shield-checkmark-outline" size={18} color="#4B7A25"/><Text style={styles.summaryText}>You can pause or cancel this schedule before execution.</Text></View>
    <PrimaryButton title="Confirm schedule" onPress={confirmPayment} icon="checkmark"/>
  </ScrollView>;

  const Success = () => <View style={[styles.page,{flex:1,justifyContent:"center"}]}>
    <View style={styles.successIcon}><Ionicons name="checkmark" size={42} color={DARK}/></View>
    <Text style={[styles.heading,{textAlign:"center",marginTop:22}]}>Payment scheduled!</Text>
    <Text style={[styles.subheading,{textAlign:"center",marginTop:8}]}>Your payment is now on your schedule.</Text>
    <Card style={[styles.balanceCard,{marginTop:25}]}><Text style={styles.inverseSmall}>SCHEDULED PAYMENT</Text><Text style={styles.balance}>{money(selectedPayment?.amount || amount)}</Text><Text style={styles.inverseSmall}>{selectedPayment?.recipient || recipient}</Text><View style={styles.balanceBottom}><Text style={styles.inverseSmall}>{selectedPayment?.date || date}</Text><View style={styles.pill}><Text style={styles.pillText}>SCHEDULED</Text></View></View></Card>
    <PrimaryButton title="View schedule" onPress={()=>goMain("Schedule")}/>
    <TouchableOpacity onPress={()=>goMain("Home")} style={{padding:18,alignItems:"center"}}><Text style={styles.link}>Back to home</Text></TouchableOpacity>
  </View>;

  const Details = () => <ScrollView contentContainerStyle={styles.page}>
    <TouchableOpacity style={styles.backButton} onPress={()=>setScreen("main")}><Ionicons name="arrow-back" size={20}/><Text style={styles.backText}>Back</Text></TouchableOpacity>
    <Header title="Payment details" subtitle="Review your scheduled payment." right={<View/>}/>
    <Card style={styles.balanceCard}><Text style={styles.inverseSmall}>SCHEDULED AMOUNT</Text><Text style={styles.balance}>{money(selectedPayment?.amount)}</Text><Text style={styles.inverseSmall}>{selectedPayment?.title}</Text></Card>
    <Card>{[["Recipient",selectedPayment?.recipient],["Date",selectedPayment?.date],["Frequency",selectedPayment?.frequency],["Status",selectedPayment?.status]].map(([a,b])=><View key={a} style={styles.detailRow}><Text style={styles.rowSub}>{a}</Text><Text style={styles.detailValue}>{b}</Text></View>)}</Card>
    <PrimaryButton title="Pause payment" onPress={()=>{setPayments(payments.map(p=>p.id===selectedPayment?.id?{...p,status:"Paused"}:p));setSelectedPayment({...selectedPayment,status:"Paused"});Alert.alert("Payment paused","This schedule is now paused.");}} dark/>
    <TouchableOpacity style={{padding:18,alignItems:"center"}} onPress={()=>Alert.alert("Cancel payment","Connect this action to your backend cancellation endpoint.")}><Text style={{color:"#B34B4B",fontWeight:"700"}}>Cancel payment</Text></TouchableOpacity>
  </ScrollView>;

  const renderContent = () => {
    if (screen==="review") return <Review/>;
    if (screen==="success") return <Success/>;
    if (screen==="details") return <Details/>;
    switch(tab) {
      case "Schedule": return <Schedule/>;
      case "Create": return <Create/>;
      case "Activity": return <Activity/>;
      case "Profile": return <Profile/>;
      default: return <Home/>;
    }
  };

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="dark-content" backgroundColor={BG}/>
    {renderContent()}
    {screen==="main" && <View style={styles.tabBar}>
      {[["Home","home-outline","home"],["Schedule","calendar-outline","calendar"],["Create","add-circle-outline","add-circle"],["Activity","time-outline","time"],["Profile","person-outline","person"]].map(([name,outline,filled])=><TouchableOpacity key={name} onPress={()=>setTab(name)} style={styles.tabItem}>
        <Ionicons name={tab===name?filled:outline} size={21} color={tab===name?"#4F8127":MUTED}/>
        <Text style={[styles.tabText,tab===name&&{color:"#4F8127",fontWeight:"700"}]}>{name}</Text>
      </TouchableOpacity>)}
    </View>}
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:BG},
  page:{paddingHorizontal:20,paddingTop:18,paddingBottom:28},
  header:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:22},
  eyebrow:{fontSize:10,fontWeight:"800",letterSpacing:2,color:"#5C8B31",marginBottom:5},
  heading:{fontSize:27,fontWeight:"800",color:DARK,letterSpacing:-0.7},
  subheading:{fontSize:12,color:MUTED,marginTop:4},
  roundIcon:{width:40,height:40,borderRadius:14,backgroundColor:WHITE,alignItems:"center",justifyContent:"center"},
  card:{backgroundColor:WHITE,borderRadius:19,padding:17,marginBottom:15},
  balanceCard:{backgroundColor:DARK,padding:20},
  cardTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  inverseSmall:{fontSize:10,color:"#B9C3D0",fontWeight:"600",letterSpacing:0.5},
  pill:{backgroundColor:GREEN,borderRadius:20,paddingHorizontal:10,paddingVertical:6},
  pillText:{fontSize:9,color:DARK,fontWeight:"800"},
  balance:{fontSize:31,color:WHITE,fontWeight:"800",marginTop:14,marginBottom:4,letterSpacing:-0.5},
  balanceBottom:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:16},
  checkCircle:{width:27,height:27,borderRadius:14,backgroundColor:GREEN,alignItems:"center",justifyContent:"center"},
  primaryButton:{height:52,backgroundColor:GREEN,borderRadius:15,alignItems:"center",justifyContent:"space-between",flexDirection:"row",paddingHorizontal:18,marginBottom:22},
  primaryButtonText:{fontSize:14,fontWeight:"800",color:DARK},
  sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:8,marginBottom:12},
  sectionTitle:{fontSize:16,fontWeight:"800",color:DARK},
  link:{fontSize:12,color:"#5D8D30",fontWeight:"800"},
  paymentRow:{backgroundColor:WHITE,borderRadius:15,padding:12,marginBottom:9,flexDirection:"row",alignItems:"center",gap:11},
  paymentIcon:{width:39,height:39,borderRadius:13,backgroundColor:"#F0F5E9",alignItems:"center",justifyContent:"center"},
  rowTitle:{fontSize:13,fontWeight:"700",color:DARK},
  rowSub:{fontSize:10,color:MUTED,marginTop:4},
  rowAmount:{fontSize:12,fontWeight:"800",color:DARK},
  summaryStrip:{backgroundColor:"#EAF5D9",borderRadius:13,padding:13,flexDirection:"row",alignItems:"center",gap:9,marginVertical:9},
  summaryText:{fontSize:11,color:"#486B2B",flex:1,lineHeight:16},
  statsRow:{flexDirection:"row",gap:10,marginTop:8},
  statCard:{flex:1,marginBottom:0},
  muted:{fontSize:10,color:MUTED},
  statValue:{fontSize:16,fontWeight:"800",color:DARK,marginTop:8},
  weekRow:{flexDirection:"row",justifyContent:"space-between",marginTop:17},
  dayCell:{alignItems:"center",gap:9},
  dayNumber:{width:30,height:32,borderRadius:10,alignItems:"center",justifyContent:"center"},
  dayActive:{backgroundColor:GREEN},
  dayText:{fontSize:12,color:DARK,fontWeight:"700"},
  monthTotal:{backgroundColor:DARK},
  monthTotalValue:{fontSize:23,color:GREEN,fontWeight:"800",marginTop:8},
  label:{fontSize:9,fontWeight:"800",letterSpacing:0.8,color:"#737D89",marginBottom:8},
  input:{height:48,borderWidth:1,borderColor:"#E9EDF0",borderRadius:12,paddingHorizontal:13,fontSize:13,color:DARK,backgroundColor:"#FCFDFC"},
  choiceRow:{flexDirection:"row",gap:7,marginBottom:17,flexWrap:"wrap"},
  choice:{paddingVertical:10,paddingHorizontal:12,borderRadius:11,backgroundColor:"#F3F5F2"},
  choiceActive:{backgroundColor:GREEN},
  choiceText:{fontSize:10,fontWeight:"700",color:DARK},
  dateValue:{fontSize:12,color:DARK,marginTop:-5,marginBottom:18},
  switchRow:{flexDirection:"row",alignItems:"center",borderTopWidth:1,borderTopColor:"#EFF1EE",paddingTop:15,marginTop:2},
  filterRow:{flexDirection:"row",gap:8,marginBottom:15},
  filterPill:{paddingHorizontal:17,paddingVertical:9,backgroundColor:WHITE,borderRadius:20},
  profileCard:{flexDirection:"row",alignItems:"center",gap:12},
  avatar:{width:48,height:48,borderRadius:24,backgroundColor:"#EAF5D9",alignItems:"center",justifyContent:"center"},
  avatarText:{fontSize:15,fontWeight:"800",color:"#4F8127"},
  profileName:{fontSize:16,fontWeight:"800",color:DARK},
  menuRow:{height:55,backgroundColor:WHITE,borderRadius:13,marginBottom:8,paddingHorizontal:14,flexDirection:"row",alignItems:"center",gap:12},
  menuText:{fontSize:12,fontWeight:"600",color:DARK,flex:1},
  backButton:{flexDirection:"row",alignItems:"center",gap:8,marginBottom:18},
  backText:{fontSize:12,fontWeight:"700",color:DARK},
  detailRow:{flexDirection:"row",justifyContent:"space-between",paddingVertical:13,borderBottomWidth:1,borderBottomColor:"#F0F2EF"},
  detailValue:{fontSize:12,color:DARK,fontWeight:"700",maxWidth:"60%",textAlign:"right"},
  successIcon:{width:78,height:78,borderRadius:39,backgroundColor:GREEN,alignSelf:"center",alignItems:"center",justifyContent:"center"},
  tabBar:{height:68,backgroundColor:WHITE,borderTopWidth:1,borderTopColor:"#EDF0EB",flexDirection:"row",justifyContent:"space-around",alignItems:"center",paddingBottom:5},
  tabItem:{alignItems:"center",justifyContent:"center",gap:4,flex:1},
  tabText:{fontSize:9,color:MUTED}
});
