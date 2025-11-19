import pgPromise from "pg-promise";
import dotenv from "dotenv";

dotenv.config();

const pgp = pgPromise({});
const types = pgp.pg.types;
types.setTypeParser(20, (value: string) => parseInt(value, 10));
types.setTypeParser(1700, (value: string) => parseFloat(value));

const db = pgp({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT) || 5432,
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
});

export default db;