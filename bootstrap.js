// Run once after schema.sql and seed.sql. Creates the admin and uploads the client photos.
import fs from 'node:fs';import bcrypt from 'bcryptjs';import {createClient} from '@supabase/supabase-js';
const E=process.env,db=createClient(E.SUPABASE_URL,E.SUPABASE_SERVICE_ROLE_KEY);
const ok=({data,error,count})=>{if(error)throw error;return{data,count}};
if(ok(await db.from('admin_users').select('*',{count:'exact',head:true})).count){console.log('Admin already exists; nothing changed.');process.exit()}
const up=async(f,p)=>{ok(await db.storage.from('ugo-kitchen-assets').upload(p,fs.readFileSync(`public/img/${f}.jpg`),{contentType:'image/jpeg',upsert:true}));return p};
for(const[f,name]of[['0115','Assorted Cow Meat Pepper Soup'],['0094','Smoky Jollof Rice'],['0135','Ofe Egusi']])ok(await db.from('products').update({image_path:await up(f,`products/${f}.jpg`)}).eq('name',name));
let n=0;for(const[f,alt]of[['0134','A plated rice dish with chicken'],['0129','A bowl of assorted meats with green garnish'],['0104','A plate of rice, plantain, egg and a fried portion'],['0088','A branded food tub'],['0119','Cooked greens served with a swallow'],['0112','A tray of prepared dishes'],['0085','A packaged food tray with the kitchen label'],['0107','Rice in catering trays']])ok(await db.from('gallery_images').insert({image_path:await up(f,`gallery/${f}.jpg`),alt_text:alt,sort_order:++n}));
ok(await db.from('admin_users').insert({username:E.ADMIN_USERNAME||'admin',password_hash:await bcrypt.hash(E.ADMIN_INITIAL_PASSWORD,12)}));
console.log('Done. Sign in at /admin and change the password.');
