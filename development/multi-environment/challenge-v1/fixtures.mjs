import { classify, power, eligibility } from '../reference-v0/model.mjs';
import { resolveProfile, resolvePower, resolveEligibility, resumeDecision } from './model.mjs';
const fresh={"fresh":true,"providerAllowed":true};
const h="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", p="bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";
const ck={"machineId":"fixture-machine","installationId":"fixture-os","sourceHash":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","policyHash":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb","jobKind":"read-only","safeResume":true,"pendingMutation":false,"cleanupVerified":true},ctx={"machineId":"fixture-machine","installationId":"fixture-os","sourceHash":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","policyHash":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb","leaseExclusive":true,"authorizationCurrent":true,"standardUser":true,"environmentRevalidated":true};
const challenge=[
["CH-01","Null profile input","unknown",()=>classify(null).role,()=>resolveProfile(null).role],
["CH-02","Inherited key is not an OS role","unknown",()=>typeof classify({productType:"toString"}).role==="function"?"function":classify({productType:"toString"}).role,()=>resolveProfile({productType:"toString"}).role],
["CH-03","String OS role rejected","unknown",()=>classify({productType:"1"}).role,()=>resolveProfile({productType:"1"}).role],
["CH-04","Rack client is distinct","client-rack",()=>classify({productType:1,chassisEvidence:["rack"]}).profile,()=>resolveProfile({productType:1,chassisEvidence:["rack"]}).profile],
["CH-05","Other chassis client distinct","client-other",()=>classify({productType:1,chassisEvidence:["other"]}).profile,()=>resolveProfile({productType:1,chassisEvidence:["other"]}).profile],
["CH-06","Unknown chassis client not unknown OS","client-unknown",()=>classify({productType:1}).profile,()=>resolveProfile({productType:1}).profile],
["CH-07","Conflicting virtualization retained","conflicting",()=>classify({virtualizationEvidence:"conflicting"}).virtualization,()=>resolveProfile({virtualizationEvidence:"conflicting"}).virtualization],
["CH-08","Null power input does not throw","unavailable",()=>power(null).observation,()=>resolvePower(null).observation],
["CH-09","Malformed device record does not throw","unavailable",()=>power({enumeration:"complete",devices:[null]}).observation,()=>resolvePower({fresh:true,enumeration:"complete",devices:[null]}).observation],
["CH-10","Reserved flag is not present","invalid",()=>power({apiOK:true,flag:16}).flagState,()=>resolvePower({apiOK:true,flag:16}).flagState],
["CH-11","No-battery plus charging contradictory","invalid",()=>power({apiOK:true,flag:136}).flagState,()=>resolvePower({apiOK:true,flag:136}).flagState],
["CH-12","Stale inventory cannot establish absence","unavailable",()=>power({apiOK:true,flag:128,enumeration:"complete",devices:[],fresh:false}).observation,()=>resolvePower({apiOK:true,flag:128,enumeration:"complete",devices:[],fresh:false}).observation],
["CH-13","Partial enumeration hides aggregate display",null,()=>power({apiOK:true,flag:1,percent:85,enumeration:"partial",devices:[]}).aggregatePercent,()=>resolvePower({apiOK:true,flag:1,percent:85,enumeration:"partial",devices:[],fresh:true}).aggregatePercent],
["CH-14","Unknown flag and empty inventory hide aggregate",null,()=>power({apiOK:true,flag:255,percent:85,enumeration:"complete",devices:[]}).aggregatePercent,()=>resolvePower({apiOK:true,flag:255,percent:85,enumeration:"complete",devices:[],fresh:true}).aggregatePercent],
["CH-15","UPS aggregate explicitly not device-attributed","System-reported aggregate; device attribution unverified",()=>power({apiOK:true,flag:0,percent:84,enumeration:"complete",devices:[{kind:"ups"}]}).aggregateLabel??null,()=>resolvePower({apiOK:true,flag:0,percent:84,enumeration:"complete",devices:[{kind:"ups"}],fresh:true}).aggregateLabel],
["CH-16","Explicit policy overrides supported read-only","blocked",()=>eligibility(classify({productType:3}),"supported","diagnostic"),()=>resolveEligibility({productType:3},"supported","diagnostic",{...fresh,policyBlocked:true})],
["CH-17","Server maintenance policy precedes unknown capability","blocked",()=>eligibility(classify({productType:3}),"unknown","maintenance"),()=>resolveEligibility({productType:3},"unknown","maintenance",fresh)],
["CH-18","Stale capability not eligible","unknown",()=>eligibility(classify({productType:1}),"supported","diagnostic"),()=>resolveEligibility({productType:1},"supported","diagnostic",{fresh:false,providerAllowed:true})],
["CH-19","Provider not allowlisted","unknown",()=>eligibility(classify({productType:1}),"supported","diagnostic"),()=>resolveEligibility({productType:1},"supported","diagnostic",{fresh:true,providerAllowed:false})]
];
const regression=[
["RG-01","Laptop","laptop",()=>resolveProfile({productType:1,chassisEvidence:["portable"]}).profile],
["RG-02","Desktop","desktop",()=>resolveProfile({productType:1,chassisEvidence:["desktop"]}).profile],
["RG-03","Server on laptop chassis","server",()=>resolveProfile({productType:3,chassisEvidence:["portable"]}).profile],
["RG-04","DC","domain-controller",()=>resolveProfile({productType:2}).role],
["RG-05","Conflicting chassis","conflicting",()=>resolveProfile({productType:1,chassisEvidence:["portable","desktop"]}).chassis],
["RG-06","Hypervisor present not guest proof","unknown",()=>resolveProfile({hypervisorPresent:true}).virtualization],
["RG-07","Zero flag documented valid","present",()=>resolvePower({apiOK:true,flag:0}).flagState],
["RG-08","255 sentinel","unknown",()=>resolvePower({apiOK:true,flag:255}).flagState],
["RG-09","Zero percentage valid",0,()=>resolvePower({apiOK:true,flag:4,percent:0,enumeration:"complete",devices:[{kind:"internal"}],fresh:true}).aggregatePercent],
["RG-10","API failure ignores output",null,()=>resolvePower({apiOK:false,flag:1,percent:88,fresh:true}).systemReportedPercent],
["RG-11","Complete absence","absent",()=>resolvePower({apiOK:true,flag:128,enumeration:"complete",devices:[],fresh:true}).observation],
["RG-12","UPS plus internal remain distinct",["internal","ups"],()=>resolvePower({apiOK:true,flag:1,enumeration:"complete",devices:[{kind:"internal"},{kind:"ups"}],fresh:true}).sources],
["RG-13","Physical desktop candidate still needs approval","requires-separate-action-approval",()=>resolveEligibility({productType:1,chassisEvidence:["desktop"],virtualizationEvidence:"physical",gui:true},"supported","maintenance",fresh)],
["RG-14","Guest blocked","blocked",()=>resolveEligibility({productType:1,chassisEvidence:["desktop"],virtualizationEvidence:"guest",gui:true},"supported","maintenance",fresh)],
["RG-15","Server supported read-only","read-only-eligible",()=>resolveEligibility({productType:3},"supported","diagnostic",fresh)],
["RG-16","Provider inventory conflict","conflicting",()=>resolvePower({apiOK:true,flag:128,enumeration:"complete",devices:[{kind:"ups"}],fresh:true}).observation],
["RG-17","Unknown percent sentinel",null,()=>resolvePower({apiOK:true,flag:1,percent:255,enumeration:"complete",devices:[{}],fresh:true}).aggregatePercent],
["RS-01","Exact read-only resume","eligible-read-only-resume",()=>resumeDecision(ck,ctx)],
["RS-02","Wrong machine","hold-identity-mismatch",()=>resumeDecision(ck,{...ctx,machineId:"other"})],
["RS-03","Wrong dual-boot installation","hold-identity-mismatch",()=>resumeDecision(ck,{...ctx,installationId:"other"})],
["RS-04","Different candidate hash","hold-identity-mismatch",()=>resumeDecision(ck,{...ctx,sourceHash:p})],
["RS-05","Different policy hash","hold-identity-mismatch",()=>resumeDecision(ck,{...ctx,policyHash:h})],
["RS-06","Mutation pending","hold-manual-review",()=>resumeDecision({...ck,pendingMutation:true},ctx)],
["RS-07","Cleanup unknown","hold-manual-review",()=>resumeDecision({...ck,cleanupVerified:null},ctx)],
["RS-08","Lease conflict","hold-runtime-gate",()=>resumeDecision(ck,{...ctx,leaseExclusive:false})],
["RS-09","Authorization expired","hold-runtime-gate",()=>resumeDecision(ck,{...ctx,authorizationCurrent:false})],
["RS-10","Elevated session disallowed","hold-runtime-gate",()=>resumeDecision(ck,{...ctx,standardUser:false})],
["RS-11","Environment not revalidated","hold-runtime-gate",()=>resumeDecision(ck,{...ctx,environmentRevalidated:false})],
["RS-12","Malformed hash","hold-invalid-checkpoint",()=>resumeDecision({...ck,sourceHash:"bad"},ctx)],
["RS-13","Maintenance replay forbidden","hold-manual-review",()=>resumeDecision({...ck,jobKind:"maintenance"},ctx)]
];
function observe(fn){try{const v=fn();return {value:v===undefined?"<undefined>":v}}catch(e){return {throws:e.name}}}
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const challengeResults=challenge.map(([id,description,expected,old,newer])=>{const before=observe(old),after=observe(newer);return {id,description,expected,before,after,v0MeetsProposal:equal(before,{value:expected}),v1Pass:equal(after,{value:expected})}});
const regressionResults=regression.map(([id,description,expected,fn])=>{const after=observe(fn);return {id,description,expected,after,v1Pass:equal(after,{value:expected})}});
console.log(JSON.stringify({challenge:challengeResults,regression:regressionResults},null,2));
if([...challengeResults,...regressionResults].some(x=>!x.v1Pass))process.exitCode=1;
