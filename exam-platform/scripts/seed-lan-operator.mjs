#!/usr/bin/env node
// Local LAN operator account, never provisioned through Khảo thí packages.
import {randomBytes} from 'node:crypto';
import {readFileSync,writeFileSync,existsSync,chmodSync} from 'node:fs';
import {resolve} from 'node:path';
import {pinHash} from '../thi/secure.mjs';
const f=resolve('thi/.env');if(!existsSync(f))throw Error('Chạy npm run setup tại exam-platform trước');
const src=readFileSync(f,'utf8');const has=/^ROOM_OPERATOR_PIN_HASH=scrypt:/m.test(src);const rotate=process.argv.includes('--rotate'),apply=process.argv.includes('--apply');
const code='NVKT01';console.log(`Thi LAN: tài khoản vận hành ${code} — ${has?'đã có':'chưa tạo'}`);
if(!apply){console.log(has?'Không sửa tài khoản. Cấp lại PIN: npm run seed:lan-operator:rotate':'Tạo: npm run seed:lan-operator:apply');process.exit(0);}
const confirm=process.argv.find(x=>x.startsWith('--confirm='))?.slice(10);
if(confirm!==(rotate?'ROTATE_LAN_OPERATOR':'SEED_LAN_OPERATOR'))throw Error('Thiếu xác nhận');
if(has&&!rotate)throw Error('Tài khoản đã tồn tại; không cấp PIN lần hai');
if(!has&&rotate)throw Error('Chưa có tài khoản để cấp lại PIN');
const pin=randomBytes(10).toString('base64url');const values=`ROOM_OPERATOR_CODE=${code}\nROOM_OPERATOR_NAME=Cán bộ vận hành phòng thi\nROOM_OPERATOR_PIN_HASH=${pinHash(pin)}\n`;
let cleaned=src.replace(/^ROOM_OPERATOR_(CODE|NAME|PIN_HASH)=.*(?:\r?\n|$)/gm,'').trimEnd();
writeFileSync(f,cleaned+'\n'+values,{mode:0o600});try{chmodSync(f,0o600);}catch{}
console.log(`\nTHI LAN — CHỈ HIỆN PIN MỘT LẦN\nMã: ${code}\nPIN: ${pin}\nLưu ngay ở nơi riêng. Đừng gửi file .env hoặc PIN cho sinh viên. Khởi động lại Thi LAN.`);
