
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { initDb, db } from './src/db';

export default function App(){
  const [events, setEvents] = useState<any[]>([]);
  useEffect(()=>{ initDb(); const evs = db.getAllSync('SELECT * FROM events'); setEvents(evs); },[]);
  return (
    <ScrollView style={{padding:20}}>
      <Text style={{fontSize:22,fontWeight:'700',marginBottom:12}}>Banquet Event Manager (Sample)</Text>
      <Text style={{fontWeight:'700'}}>Seeded Events:</Text>
      {events.map(e=> <View key={e.id} style={{marginBottom:10}}><Text style={{fontWeight:'700'}}>{e.partyName} — {e.date}</Text><Text>Menu ID: {e.menuId} — Pax: {e.pax}</Text></View>)}
      <Text style={{marginTop:20,color:'#555'}}>Run with Expo (npm install → npx expo start)</Text>
    </ScrollView>
  );
}
