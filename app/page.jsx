import {existsSync} from 'node:fs';
import {join} from 'node:path';
import Cafe from './Cafe';
const photo=(name,alt,label,width,height,colour=false)=>({src:'/images/'+name,alt,label,width,height,colour});
const available=p=>existsSync(join(process.cwd(),'public',p.src.slice(1)));
const wide=photo('cafe-wide.webp','Wide view of the café staircase, counter, illustrated arch and chairs','The whole room',1280,961);
const ramen=photo('ramen.webp','A bowl of ramen on a white table against the café interior','A bowl of comfort',1280,961,true);
const gallery=[
 photo('sketch-corner.webp','Ink-outlined brick wall and painted botanical artwork beside a table','01 / In the details',960,1280),
 photo('coffee-and-sandwiches.webp','Coffee, iced drinks and sandwiches on a tray','02 / Something to share',960,1280,true),
 photo('drawn-hallway.webp','Drawn doorway, wall clock and patterned floor','03 / Down the hallway',960,1280),
 photo('ramen-and-sandwiches.webp','Ramen and toasted sandwiches on a white table','04 / Around the table',1280,946,true)
].filter(available);
export default function Home(){
 return <Cafe assets={{experience:available(wide)?wide:photo('counter.jpg','Hand-drawn details around the café counter','The counter',720,960),menu:available(ramen)?ramen:photo('food.jpg','Café food spread with ramen, noodles and sandwiches','Around the table',720,960,true),gallery}}/>;
}
