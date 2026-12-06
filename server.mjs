import http from 'node:http';
import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {handle} from './app.mjs';
import {SCHEMA} from './app.mjs';
fs.mkdirSync('.local',{recursive:true});const sqlite=new DatabaseSync('.local/sherlock.sqlite');sqlite.exec('PRAGMA journal_mode=WAL;'+SCHEMA);
const DB={prepare(sql){return {bind(...args){return {async all(){return {results:sqlite.prepare(sql).all(...args)}},async first(){return sqlite.prepare(sql).get(...args)||null},async run(){return sqlite.prepare(sql).run(...args)},_sql:sql,_args:args}}}},async batch(queries){sqlite.exec('BEGIN IMMEDIATE');try{const results=queries.map(q=>sqlite.prepare(q._sql).run(...q._args));sqlite.exec('COMMIT');return results}catch(e){sqlite.exec('ROLLBACK');throw e}}};
const port=Number(process.env.PORT||5173);const server=http.createServer(async(req,res)=>{try{const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>250000){res.writeHead(413);res.end('Request too large');return}chunks.push(chunk)}const url='http://'+(req.headers.host||'127.0.0.1:'+port)+req.url,body=chunks.length?Buffer.concat(chunks):undefined;const request=new Request(url,{method:req.method,headers:req.headers,...(body?{body,duplex:'half'}:{})}),response=await handle(request,{DB,LOCAL:true});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch(e){res.writeHead(500);res.end('Local server error')}});server.listen(port,'127.0.0.1',()=>console.log('Sherlock Desk: http://127.0.0.1:'+port));
