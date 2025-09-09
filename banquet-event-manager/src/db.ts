
import * as SQLite from 'expo-sqlite';
export const db = SQLite.openDatabaseSync('banquet.db');
export function initDb() {
  db.execSync('PRAGMA foreign_keys = ON;');
  db.execSync(`CREATE TABLE IF NOT EXISTS menus(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, costPerPlate REAL);`);
  db.execSync(`CREATE TABLE IF NOT EXISTS employees(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, role TEXT, wage REAL);`);
  db.execSync(`CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, partyName TEXT, phone TEXT, menuId INTEGER, employeesCount INTEGER, pax INTEGER, remarks TEXT);`);
  db.execSync(`CREATE TABLE IF NOT EXISTS addons(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, price REAL, type TEXT);`);
  db.execSync(`CREATE TABLE IF NOT EXISTS event_addons(event_id INTEGER, addon_id INTEGER, qty INTEGER DEFAULT 1, PRIMARY KEY(event_id, addon_id));`);
  db.execSync(`CREATE TABLE IF NOT EXISTS expenses(id INTEGER PRIMARY KEY AUTOINCREMENT, event_id INTEGER, category TEXT, amount REAL, status TEXT);`);

  const m = db.getFirstSync('SELECT COUNT(*) as c FROM menus') as any;
  if(m.c===0){
    db.execSync(`INSERT INTO menus(name,costPerPlate) VALUES 
      ('Standard',999),('Deluxe',1199),('Platinum',1349);`);
  }

  const e = db.getFirstSync('SELECT COUNT(*) as c FROM employees') as any;
  if(e.c===0){
    db.execSync("INSERT INTO employees(name,role,wage) VALUES ('Ramesh','Cook',2000),('Sanjay','Waiter',800);");
  }

  const a = db.getFirstSync('SELECT COUNT(*) as c FROM addons') as any;
  if(a.c===0){
    db.execSync("INSERT INTO addons(name,price,type) VALUES ('DJ with floor',8000,'addon'),('Chaat Counter',125,'live');");
  }

  const ev = db.getFirstSync('SELECT COUNT(*) as c FROM events') as any;
  if(ev.c===0){
    db.execSync("INSERT INTO events(date,partyName,phone,menuId,employeesCount,pax,remarks) VALUES ('2025-09-15','Sharma Wedding','9876543210',2,15,200,'Evening function');");
    const eid = (db.getFirstSync('SELECT last_insert_rowid() as id') as any).id;
    db.execSync(`INSERT INTO event_addons(event_id,addon_id,qty) VALUES (${eid},1,1),(${eid},2,1);`);
    db.execSync(`INSERT INTO expenses(event_id,category,amount,status) VALUES (${eid},'Decoration',20000,'Paid');`);
  }
}
