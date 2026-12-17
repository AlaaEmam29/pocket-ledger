import fs from "node:fs/promises";


const DB_PATH = new URL("./db.json", import.meta.url);

const getDB = async (): Promise<any> => {
  const db = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(db);
};

const saveDB = async (db: any) => {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
};

const insertDB = async (dbRow:string, note: string) => {
  const db = await getDB();
  db[dbRow].push(note);
  await saveDB(db);
  return db;
};

