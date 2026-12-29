import sqlite3,json, pathlib, hashlib
rows=[('North','2026-01-03',120),('South','2026-01-04',80),('North','2026-02-01',90),('South','2026-02-03',150),('North','2025-12-31',900)]
db=sqlite3.connect(':memory:');db.execute('CREATE TABLE sales(region TEXT, day TEXT, amount INTEGER)');db.executemany('INSERT INTO sales VALUES(?,?,?)',rows)
queries=[('correct',"SELECT region, SUM(amount) AS total FROM sales WHERE day >= '2026-01-01' AND day < '2027-01-01' GROUP BY region ORDER BY region"),('wrong',"SELECT region, SUM(amount) AS total FROM sales GROUP BY region ORDER BY region")]
out={"engine":"SQLite "+sqlite3.sqlite_version,"synthetic":True,"dataset":rows,"queries":[]}
for name,sql in queries:out['queries'].append({'id':name,'sql':sql,'result':db.execute(sql).fetchall()})
out['datasetSha256']=hashlib.sha256(json.dumps(rows,sort_keys=True).encode()).hexdigest()
pathlib.Path('src/sql-result.json').write_text(json.dumps(out,indent=2))
