
export type Menu = { id?: number; name: string; costPerPlate: number; };
export type Employee = { id?: number; name: string; role: string; wage?: number; };
export type Addon = { id?: number; name: string; price: number; type: 'addon'|'live'; };
export type Expense = { id?: number; event_id: number; category: string; amount: number; status?: 'Paid'|'Unpaid'; };
export type Event = { id?: number; date: string; partyName: string; phone?: string; menuId?: number; employeesCount?: number; pax?: number; remarks?: string; };
