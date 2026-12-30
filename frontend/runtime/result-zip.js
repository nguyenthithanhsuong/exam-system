// Read only a bounded ZIP32 directory and decompress one result at a time.
// Result authenticity and room/campaign identity are checked again by the server.
const MAX_ZIP = 300_000_000, MAX_ENTRY = 45_000_000, MAX_COUNT = 500;
const fail = () => { throw Error("ZIP kết quả không hợp lệ, bị hỏng hoặc vượt giới hạn"); };
const view = async blob => new DataView(await blob.arrayBuffer());
const decode = (d,start,end) => new TextDecoder("utf-8",{fatal:true}).decode(new Uint8Array(d.buffer,start,end-start));
const crcTable = Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=(n&1)?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
export async function readResultZip(file) {
  if (file.size < 22 || file.size > MAX_ZIP) fail();
  const tailStart=Math.max(0,file.size-65557), tail=await view(file.slice(tailStart));
  let e=tail.byteLength-22;
  for (;e>=0;e--) if(tail.getUint32(e,true)===0x06054b50 && e+22+tail.getUint16(e+20,true)===tail.byteLength) break;
  if(e<0) fail();
  const count=tail.getUint16(e+10,true), length=tail.getUint32(e+12,true), start=tail.getUint32(e+16,true);
  if(!count || count>MAX_COUNT+1 || tail.getUint16(e+4,true)||tail.getUint16(e+6,true)||tail.getUint16(e+8,true)!==count||start+length!==tailStart+e||length>2_000_000)fail();
  const cd=await view(file.slice(start,start+length)), names=new Set(), members=[], ranges=[];
  let p=0,total=0;
  for(let i=0;i<count;i++){
    if(p+46>length||cd.getUint32(p,true)!==0x02014b50)fail();
    const flags=cd.getUint16(p+8,true),method=cd.getUint16(p+10,true),crc=cd.getUint32(p+16,true),packed=cd.getUint32(p+20,true),size=cd.getUint32(p+24,true),
      n=cd.getUint16(p+28,true),extra=cd.getUint16(p+30,true),comment=cd.getUint16(p+32,true),local=cd.getUint32(p+42,true);
    if(p+46+n+extra+comment>length||!n||n>512||(flags&~0x800)||![0,8].includes(method)||size>MAX_ENTRY||packed>MAX_ENTRY||local+30>start)fail();
    const name=decode(cd,p+46,p+46+n);p+=46+n+extra+comment;
    if(name.includes("\\")||name.startsWith("/")||name.split("/").some(x=>!x||x==="."||x==="..")||names.has(name.toLowerCase()))fail();
    names.add(name.toLowerCase());total+=size;if(total>MAX_ZIP)fail();
    const lh=await view(file.slice(local,local+30));
    if(lh.getUint32(0,true)!==0x04034b50||lh.getUint16(6,true)!==flags||lh.getUint16(8,true)!==method||lh.getUint32(14,true)!==crc||lh.getUint32(18,true)!==packed||lh.getUint32(22,true)!==size||lh.getUint16(26,true)!==n)fail();
    const at=local+30+n+lh.getUint16(28,true);
    if(at+packed>start||decode(await view(file.slice(local+30,local+30+n)),0,n)!==name)fail();
    ranges.push([local,at+packed]);
    if(name==="manifest.json"){if(size>1_000_000)fail();continue;}
    if(!/\.(exam|json|ketqua|xlsx)$/i.test(name)||!size||(/\.xlsx$/i.test(name)&&size>6_000_000))fail();
    members.push({name:`${file.name} / ${name}`,size,async extract(){
      let stream=file.slice(at,at+packed).stream();
      if(method===8)stream=stream.pipeThrough(new DecompressionStream("deflate-raw"));
      const reader=stream.getReader(),parts=[];let bytes=0,checksum=0xffffffff;
      try{
        for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>size){await reader.cancel();fail();}for(const b of value)checksum=crcTable[(checksum^b)&255]^(checksum>>>8);parts.push(value);}
      }finally{reader.releaseLock();}
      if(bytes!==size||((checksum^0xffffffff)>>>0)!==crc)fail();
      return new File(parts,name.split("/").at(-1));
    }});
  }
  ranges.sort((a,b)=>a[0]-b[0]);
  if(p!==length||!members.length||members.length>MAX_COUNT||ranges.some((r,i)=>i&&r[0]<ranges[i-1][1]))fail();
  return members;
}
