import type { NextConfig } from 'next';
// Static Next App Router export: the existing independent Nest servers host the
// compiled assets on the same origin. No DB or server secret enters this project.
const config: NextConfig = {output:'export',basePath:'/next',trailingSlash:true,images:{unoptimized:true},poweredByHeader:false};
export default config;
