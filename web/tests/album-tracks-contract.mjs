import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
// Optional source argument supports a real baseline red run, not a copied implementation.
const { albumTracks } = await import(process.argv[2] ? pathToFileURL(resolve(process.argv[2])) : new URL('../lib/xmly.js', import.meta.url))
const original = globalThis.fetch
const results = []
const row = {trackId: 42, title:'Fixture', duration:9, createdAt:17, isPaid:true, isFree:false, isAuthorized:false, playtimes:12, comments:3, likes:4, orderNo:31, coverMiddle:'//image.invalid/a!x', nickname:'Anchor', albumTitle:'Album', intro:'Intro'}
const expected = {id:42,title:'Fixture',duration:9,createdAt:17,isPaid:true,isFree:false,isAuthorized:false,playCount:12,comments:3,likes:4,orderNo:31,cover:'https://image.invalid/a',anchorName:'Anchor',albumTitle:'Album',intro:'Intro'}
const mobile = (extra={}) => ({ret:0,data:{list:[row],maxPageId:3,totalCount:0,pageId:2,...extra}})
const show = more => ({ret:200,data:{tracksAudioPlay:[{trackId:42,trackName:'Fallback',index:31}],hasMore:more}})
async function test(name, fn) { try { await fn(); results.push({name,pass:true}) } catch(e) {results.push({name,pass:false,error:e.message})} }
function stub(replies) {const calls=[]; globalThis.fetch=async (url,options)=>{calls.push({url:new URL(url),options});assert.ok(replies.length,'unexpected extra fetch');const value=replies.shift();if(value instanceof Error)throw value;if(value?.http)return {ok:false,status:value.http};if(value?.badJson)return {ok:true,json:async()=>{throw Error('invalid JSON')}};return {ok:true,json:async()=>value}};return calls}
try {
 await test('v2 URL, normalized exact shape, anonymous and single requested page',async()=>{const calls=stub([mobile()]);const out=await albumTracks(73,2,30);assert.deepEqual(out,{tracks:[expected],maxPageId:3,totalCount:0,pageId:2});assert.equal(calls.length,1);assert.equal(calls[0].url.pathname,'/mobile/v1/album/track/v2');assert.equal(calls[0].url.searchParams.get('albumId'),'73');assert.equal(calls[0].url.searchParams.get('pageId'),'2');assert.equal(calls[0].url.searchParams.get('pageSize'),'30');assert.equal(calls[0].options.headers.cookie,undefined)})
 await test('known total and page retained',async()=>{stub([mobile({totalCount:65})]);assert.equal((await albumTracks(73,2)).totalCount,65)})
 await test('missing total stays unknown',async()=>{const data=mobile();delete data.data.totalCount;stub([data]);assert.equal((await albumTracks(73,2)).totalCount,0)})
 await test('dynamic lower-bound maxPageId on separate on-demand pages',async()=>{const calls=stub([mobile({pageId:1,maxPageId:2}),mobile({pageId:2,maxPageId:3})]);assert.equal((await albumTracks(73,1)).maxPageId,2);assert.equal(calls.length,1);assert.equal((await albumTracks(73,2)).maxPageId,3);assert.equal(calls.length,2)})
 for(const [name,failure] of [['network',Error('offline')],['HTTP',{http:503}],['JSON',{badJson:true}],['API',{ret:924}],['empty',mobile({list:[]})],['bad list shape',mobile({list:{}})]]) {
  await test(name+' falls back to revision with legacy shape',async()=>{const calls=stub([failure,show(true)]);const out=await albumTracks(73,2,30);assert.equal(calls.length,2);assert.equal(calls[1].url.pathname,'/revision/play/v1/show');assert.equal(calls[1].url.searchParams.get('num'),'2');assert.equal(calls[1].url.searchParams.get('size'),'30');assert.equal(out.totalCount,0);assert.equal(out.maxPageId,3);assert.equal(out.pageId,2);assert.deepEqual(Object.keys(out).sort(),['maxPageId','pageId','totalCount','tracks']);assert.equal(out.tracks[0].title,'Fallback')})
 }
 await test('revision terminal page does not invent next page',async()=>{stub([{ret:1},show(false)]);assert.equal((await albumTracks(73,2)).maxPageId,2)})
 await test('both failures retain primary error',async()=>{stub([{http:503},{http:502}]);await assert.rejects(albumTracks(73),e=>e.code==='HTTP_503')})
 await test('invalid album does not fetch',async()=>{const calls=stub([]);await assert.rejects(albumTracks('not-an-id'),e=>e.code==='BAD_REQUEST');assert.equal(calls.length,0)})
} finally { globalThis.fetch=original }
console.log(JSON.stringify({total:results.length,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,results},null,2))
process.exitCode=results.some(r=>!r.pass)?1:0
