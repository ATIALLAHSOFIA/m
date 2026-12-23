import {drizzle} from 'drizzle-orm/better-sqlite3';
import {and,eq} from 'drizzle-orm';
import {models} from '../models/records.js';

export function createRecordRepository(db){
 const orm=drizzle(db);
 const scoped=(table,owner,id)=>and(eq(table.user_id,owner),eq(table.id,id));
 return {
  get(type,owner,id){const table=models[type];return orm.select().from(table).where(scoped(table,owner,id)).get()},
  create(type,owner,values){const table=models[type];return orm.insert(table).values({...values,user_id:owner}).returning().get()},
  update(type,owner,id,values){const table=models[type];return orm.update(table).set(values).where(scoped(table,owner,id)).returning().get()},
  delete(type,owner,id){const table=models[type];return orm.delete(table).where(scoped(table,owner,id)).run().changes>0}
 };
}
