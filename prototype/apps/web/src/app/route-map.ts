// Canonical URLs and access-aware navigation for the examination workspace.
export const routeMap: Record<string, Record<string, string>> = {
  KT: { overview:'dashboard', questions:'question-bank', import:'import-questions', campaigns:'exams-papers', barems:'barems', papers:'papers',
    'room-admin':'rooms', assignment:'assignments', monitoring:'monitoring', 'grading-admin':'grading-assignments', incidents:'incidents',
    results:'results', settings:'settings', regrading:'regrading', 'incident-catalog':'incident-catalog', help:'help' },
  GT: { rooms:'rooms', history:'history', incidents:'incidents' }, ADM: { accounts:'accounts' }, SV: { exams:'exams', history:'history', exam:'exam' }, GV: {grading:'grading',history:'history'}
};
export const prefixes: Record<string,string> = { KT:'office', GT:'proctor', ADM:'admin', SV:'student', GV:'grader' };
export function homeForRole(role: string) { return ({KT:'overview',GT:'rooms',ADM:'accounts',SV:'exams',GV:'grading'} as Record<string,string>)[role]||'overview'; }
export function routeFor(role: string, view: string) {
  const section = prefixes[role] || 'office';
  const slug = routeMap[role]?.[view] || routeMap[role]?.[homeForRole(role)] || 'dashboard';
  return `/${section}/${slug}`;
}
export function viewFromPath(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  const role = Object.keys(prefixes).find(key => prefixes[key]===parts[0]);
  if (!role || parts.length!==2) return null;
  const view = Object.keys(routeMap[role]).find(key=>routeMap[role][key]===parts[1]);
  return view ? {role,view} : null;
}
