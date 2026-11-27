import type {IncomingMessage,ServerResponse} from 'node:http';
// Typed boundary for the existing business logic. Do not change public API or
// allow asynchronous writes to interleave while the legacy state is being updated.
export interface RuntimePort {
  dispatch(req: IncomingMessage,res: ServerResponse): Promise<void>;
  checkDatabase(): Promise<unknown>;
  hasBundle?(): boolean;
  tick?(): Promise<boolean|undefined>;
}
interface HttpResponse extends ServerResponse { status(code:number): HttpResponse; json(value:unknown): void }
export class ExamDispatchService {
  private tail:Promise<void>=Promise.resolve();
  private pending=0;
  private closing=false;
  constructor(private readonly runtime:RuntimePort,private readonly appName:'khao-thi'|'thi',private readonly onMutation:()=>void){}
  async health(){await this.runtime.checkDatabase();return {ok:true,app:this.appName,database:'postgresql',candidate:true,...(this.runtime.hasBundle?{hasBundle:this.runtime.hasBundle()}:{}),independent:true};}
  private async enqueue(task:()=>Promise<void>){
    this.pending++;
    const previous=this.tail;let release!:()=>void;
    this.tail=new Promise<void>(resolve=>{release=resolve;});
    try{await previous;await task();}finally{this.pending--;release();}
  }
  async route(req:IncomingMessage,res:HttpResponse){
    if(this.closing||this.pending>=128){res.status(503).json({error:'Máy chủ đang bận, vui lòng thử lại'});return;}
    await this.enqueue(async()=>{if(req.aborted||res.destroyed)return;await this.runtime.dispatch(req,res);const url=req.url??'';if(req.method!=='GET'&&req.method!=='HEAD'&&url.startsWith('/api/')&&!url.startsWith('/api/auth')&&res.statusCode>=200&&res.statusCode<300)this.onMutation();});
  }
  async maintenance(){if(this.closing||this.pending||!this.runtime.tick)return;await this.enqueue(async()=>{if(await this.runtime.tick?.())this.onMutation();});}
  async stop(){this.closing=true;await this.tail;}
}
