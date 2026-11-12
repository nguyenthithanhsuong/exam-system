// A reusable comparison helper. Match percentage quotas using largest remainder,
// not naive % equality (e.g., 3 questions cannot exactly represent 33.3%).
export function allocatePercentages(keys: readonly string[], percentages: Record<string, number>, total: number): Record<string, number> | null {
  if (!Number.isInteger(total) || total < 1 || !keys.length) return null;
  const values = keys.map(k => Number(percentages?.[k]));
  if (values.some(v => !Number.isFinite(v) || v < 0 || v > 100)
    || Math.abs(values.reduce((sum,v)=>sum+v,0)-100) > 0.0001) return null;
  const fractions = values.map(v=>v*total/100);
  const counts = fractions.map(Math.floor);
  const left = total-counts.reduce((sum,v)=>sum+v,0);
  const order=keys.map((_,i)=>i).sort((a,b)=> (fractions[b]-counts[b])-(fractions[a]-counts[a]) || a-b);
  for (let i=0;i<left;i++) counts[order[i]]++;
  return Object.fromEntries(keys.map((key,i)=>[key,counts[i]]));
}

export function assessCounts(expected: Record<string, number> | null, actual: Record<string, number>) {
  if (!expected) return {matches:false, difference:null};
  const difference=Object.keys(expected).reduce((sum,key)=>sum+Math.abs(expected[key]-(actual[key]||0)),0);
  return {matches:difference===0, difference};
}
