import { connect } from "./client.mjs";
for (const app of ["khao-thi", "thi"]) {
  const db = await connect(app);
  try {
    const identity =
      await db.$queryRaw`SELECT current_database() AS database, current_setting('server_version') AS version`;
    const tables =
      await db.$queryRaw`SELECT relname AS table_name, n_live_tup::text AS estimated_rows, n_dead_tup::text AS estimated_dead_rows, pg_size_pretty(pg_total_relation_size(relid)) AS total_size, pg_total_relation_size(relid)::text AS total_bytes FROM pg_stat_user_tables ORDER BY pg_total_relation_size(relid) DESC`;
    const columns =
      await db.$queryRaw`SELECT tablename, attname AS column_name, avg_width FROM pg_stats WHERE schemaname='public' ORDER BY avg_width DESC LIMIT 20`;
    const indexes =
      await db.$queryRaw`SELECT relname AS table_name,indexrelname AS index_name,idx_scan::text AS scans FROM pg_stat_user_indexes ORDER BY relname,indexrelname`;
    console.log("\n" + app, identity[0]);
    console.table(tables);
    console.table(columns);
    console.table(indexes);
  } finally {
    await db.$disconnect();
  }
}
