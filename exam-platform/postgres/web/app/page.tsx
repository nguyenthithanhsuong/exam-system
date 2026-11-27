import OfficeView from '../components/OfficeView';
import LanView from '../components/LanView';
import LegacyController from '../components/LegacyController';
export const dynamic = 'force-dynamic';
export default function Page(){
 const app=process.env.EXAM_WEB_APP;
 if(app!=='khao-thi'&&app!=='thi')throw Error('Set EXAM_WEB_APP');
 return <>{app==='thi'?<LanView/>:<OfficeView/>}<LegacyController/></>;
}
