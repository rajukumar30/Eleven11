import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { unzipSync } from 'fflate';

const root=process.cwd();
const archive=join(root,'eleven11-optimized-photos.zip');
if(existsSync(archive)){
 const names=['cafe-wide.webp','sketch-corner.webp','coffee-and-sandwiches.webp','ramen.webp','drawn-hallway.webp','ramen-and-sandwiches.webp'];
 const allowed=new Set(names.map(name=>'public/images/'+name));
 const raw=readFileSync(archive);
 if(raw.length>8_000_000)throw Error('Photo archive exceeds 8 MB');
 const files=unzipSync(raw,{filter: entry=>allowed.has(entry.name)&&entry.originalSize<=2_000_000});
 for(const name of names){
  const path='public/images/'+name;
  const bytes=files[path];
  if(!bytes||bytes.length<12||Buffer.from(bytes.subarray(0,4)).toString()!=='RIFF'||Buffer.from(bytes.subarray(8,12)).toString()!=='WEBP')throw Error('Invalid or missing WebP: '+name);
 }
 mkdirSync(join(root,'public','images'),{recursive:true});
 for(const name of names)writeFileSync(join(root,'public','images',name),files['public/images/'+name]);
 console.log('Prepared '+names.length+' optimized café photographs.');
}
