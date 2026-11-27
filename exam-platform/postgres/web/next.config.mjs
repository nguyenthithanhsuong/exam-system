const app=process.env.EXAM_WEB_APP;
const origin=process.env.EXAM_API_ORIGIN;
if(!['khao-thi','thi'].includes(app)||!/^http:\/\/127\.0\.0\.1:\d+$/.test(origin||''))throw Error('Configure EXAM_WEB_APP and local EXAM_API_ORIGIN');
export default {
 distDir: app==='thi'?'.next-lan':'.next-office',
 poweredByHeader:false,
 async rewrites(){return ['/api/:path*','/socket.io/:path*','/ui/:path*','/app.js','/styles.css','/icons.svg','/favicon.svg','/docs/:path*','/docs-json','/docs-yaml'].map(source=>({source,destination:origin+source}));},
 async headers(){return [{source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'same-origin'}]}];},
};
