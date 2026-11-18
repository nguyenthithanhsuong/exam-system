/** Tìm kiếm, lọc và sắp xếp danh sách tài khoản từ GET /accounts. */
export type AccountRow = {
  id?: string;
  full_name?: string | null;
  username?: string | null;
  email?: string | null;
  phone?: string | null;
  status?: string | null;
  user_roles_user_id_rel?: Array<{ role_id_relation?: { code?: string | null } | null }> | null;
};
export type AccountSortKey = 'NAME_ASC' | 'NAME_DESC' | 'EMAIL_ASC' | 'EMAIL_DESC' | 'ROLE_ASC' | 'STATUS_ASC';
export type AccountFilters = {
  query: string;
  roles: readonly string[];
  roleMatch: 'ANY' | 'ALL';
  status: string;
  sort: AccountSortKey;
};
const collator = new Intl.Collator('vi', { numeric: true, sensitivity: 'base' });
const fold = (value: unknown): string => String(value ?? '').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g,'D').toLocaleLowerCase('vi');

export function accountRoles(account: AccountRow): string[] {
  return [...new Set((account.user_roles_user_id_rel ?? []).map(r => r?.role_id_relation?.code)
    .filter((code): code is string => typeof code === 'string' && code.length > 0))];
}

export function filterAndSortAccounts<T extends AccountRow>(accounts: readonly T[], filters: AccountFilters): T[] {
  const terms = fold(filters.query).split(/\s+/).filter(Boolean);
  const wantedRoles = [...new Set(filters.roles)];
  const results = accounts.filter(account => {
    if (filters.status !== 'ALL' && String(account.status ?? '').toUpperCase() !== filters.status.toUpperCase()) return false;
    const roles = accountRoles(account);
    if (wantedRoles.length) {
      const matches = (role: string) => role === '__NO_ROLE__' ? roles.length === 0 : roles.includes(role);
      if (filters.roleMatch === 'ALL' ? !wantedRoles.every(matches) : !wantedRoles.some(matches)) return false;
    }
    const haystack = fold([account.full_name, account.email, account.username, account.phone, ...roles].filter(Boolean).join(' '));
    return terms.every(term => haystack.includes(term));
  });
  return results.sort((left, right) => {
    const compare = (key: keyof AccountRow) => collator.compare(String(left[key] ?? ''), String(right[key] ?? ''));
    const roles = () => collator.compare(accountRoles(left).sort(collator.compare).join(', '), accountRoles(right).sort(collator.compare).join(', '));
    let order: number;
    switch (filters.sort) {
      case 'NAME_ASC': order = compare('full_name'); break;
      case 'NAME_DESC': order = -compare('full_name'); break;
      case 'EMAIL_ASC': order = compare('email'); break;
      case 'EMAIL_DESC': order = -compare('email'); break;
      case 'ROLE_ASC': order = roles(); break;
      case 'STATUS_ASC': order = compare('status'); break;
      default: order = compare('full_name');
    }
    return order || collator.compare(String(left.id ?? ''), String(right.id ?? ''));
  });
}
