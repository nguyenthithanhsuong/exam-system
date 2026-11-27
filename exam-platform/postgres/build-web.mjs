import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
for(const [app,port] of [['khao-thi',3100],['thi',3101]]){
 const p=spawnSync(process.execPath,[join(import.meta.dirname,'node_modules/next/dist/bin/next'),'build','web'],{cwd:import.meta.dirname,env:{...process.env,EXAM_WEB_APP:app,EXAM_API_ORIGIN:`http://127.0.0.1:${port}`,NODE_ENV:'production'},stdio:'inherit'});if(p.status!==0)process.exit(p.status||1);
}
