import assert from 'node:assert/strict';
import test from 'node:test';
import { accountRoles, filterAndSortAccounts } from '../apps/web/src/app/account-list-utils.ts';

const rows = [
  { id: '1', full_name: 'Nguyễn Văn An', email: 'an@example.test', status: 'ACTIVE',
    user_roles_user_id_rel: [{role_id_relation:{code:'ADM'}},{role_id_relation:{code:'KT'}}] },
  { id: '2', full_name: 'Trần Thị Bình', username: 'sv001', email: 'binh@example.test', status: 'LOCKED',
    user_roles_user_id_rel: [{role_id_relation:{code:'SV'}}] },
  { id: '3', full_name: 'Lê Văn Cường', email: 'cuong@example.test', phone: '0912345678', status: 'ACTIVE',
    user_roles_user_id_rel: [{role_id_relation:{code:'GT'}}] },
];
const base = {query:'',roles:[],roleMatch:'ANY',status:'ALL',sort:'NAME_ASC'};

test('Tìm kiếm không dấu theo tên, username, email, điện thoại và mã vai trò', () => {
  assert.deepEqual(filterAndSortAccounts(rows,{...base,query:'nguyen van'}).map(a=>a.id),['1']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,query:'SV001'}).map(a=>a.id),['2']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,query:'cuong@example.test'}).map(a=>a.id),['3']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,query:'091234'}).map(a=>a.id),['3']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,query:'ADM'}).map(a=>a.id),['1']);
});

test('Tab trạng thái và vai trò kết hợp, hỗ trợ tài khoản nhiều vai trò', () => {
  assert.deepEqual(accountRoles(rows[0]),['ADM','KT']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,status:'ACTIVE',roles:['KT']}).map(a=>a.id),['1']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,status:'LOCKED',roles:['SV']}).map(a=>a.id),['2']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,roles:['ADM','GT'],roleMatch:'ALL'}),[]);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,roles:['ADM','KT'],roleMatch:'ALL'}).map(a=>a.id),['1']);
});

test('Sắp xếp ổn định theo tên và email; không biến đổi dữ liệu gốc', () => {
  assert.deepEqual(filterAndSortAccounts(rows,{...base,sort:'NAME_ASC'}).map(a=>a.id),['3','1','2']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,sort:'NAME_DESC'}).map(a=>a.id),['2','1','3']);
  assert.deepEqual(filterAndSortAccounts(rows,{...base,sort:'EMAIL_ASC'}).map(a=>a.id),['1','2','3']);
  assert.equal(rows[0].id,'1');
});
