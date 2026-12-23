import { classify, power, eligibility } from './model.mjs';
const cases = [
  ["ME-01", "laptop", ()=>classify({productType:1,chassisEvidence:["portable"]}).profile, "laptop"],
  ["ME-02", "desktop", ()=>classify({productType:1,chassisEvidence:["desktop"]}).profile, "desktop"],
  ["ME-03", "server OS on portable hardware", ()=>classify({productType:3,chassisEvidence:["portable"]}).profile, "server"],
  ["ME-04", "DC distinguished", ()=>classify({productType:2,chassisEvidence:["desktop"]}).role, "domain-controller"],
  ["ME-05", "no chassis evidence", ()=>classify({productType:1}).profile, "unknown"],
  ["ME-06", "conflicting chassis", ()=>classify({productType:1,chassisEvidence:["portable","desktop"]}).chassis, "conflicting"],
  ["ME-07", "hypervisor not guest proof", ()=>classify({hypervisorPresent:true}).virtualization, "unknown"],
  ["ME-08", "known guest", ()=>classify({virtualizationEvidence:"guest"}).virtualization, "guest"],
  ["ME-09", "desktop absence", ()=>power({apiOK:true,flag:128,percent:255,enumeration:"complete",devices:[]}).observation, "absent"],
  ["ME-10", "batteryless laptop remains portable", ()=>classify({productType:1,chassisEvidence:["portable"],batteryAbsent:true}).profile, "laptop"],
  ["ME-11", "desktop UPS", ()=>power({apiOK:true,flag:1,percent:95,enumeration:"complete",devices:[{kind:"ups"}]}).sources, ["ups"]],
  ["ME-12", "multiple sources", ()=>power({apiOK:true,flag:1,percent:90,enumeration:"complete",devices:[{kind:"internal"},{kind:"ups"}]}).sources, ["internal","ups"]],
  ["ME-13", "unknown battery type", ()=>power({apiOK:true,flag:1,enumeration:"complete",devices:[{}]}).sources, ["unknown"]],
  ["ME-14", "255 flag unknown", ()=>power({apiOK:true,flag:255,percent:255,enumeration:"complete",devices:[]}).flagState, "unknown"],
  ["ME-15", "255 percent not rendered", ()=>power({apiOK:true,flag:255,percent:255,enumeration:"complete",devices:[]}).aggregatePercent, null],
  ["ME-16", "zero valid percentage", ()=>power({apiOK:true,flag:4,percent:0,enumeration:"complete",devices:[{kind:"internal"}]}).aggregatePercent, 0],
  ["ME-17", "API failure ignores outputs", ()=>power({apiOK:false,flag:128,percent:88,enumeration:"complete",devices:[]}).aggregatePercent, null],
  ["ME-18", "failed enumeration", ()=>power({apiOK:true,flag:128,enumeration:"failed"}).observation, "unavailable"],
  ["ME-19", "empty vs unknown", ()=>power({apiOK:true,flag:255,enumeration:"complete",devices:[]}).observation, "absence-unconfirmed"],
  ["ME-20", "provider conflict", ()=>power({apiOK:true,flag:128,enumeration:"complete",devices:[{kind:"ups"}]}).observation, "conflicting"],
  ["ME-21", "other direction conflict", ()=>power({apiOK:true,flag:1,enumeration:"complete",devices:[]}).observation, "conflicting"],
  ["ME-22", "server maintenance restricted", ()=>eligibility(classify({productType:3}),"supported","maintenance"), "blocked"],
  ["ME-23", "DC maintenance restricted", ()=>eligibility(classify({productType:2}),"supported","maintenance"), "blocked"],
  ["ME-24", "unknown capability", ()=>eligibility(classify({productType:1}),"unknown","diagnostic"), "unknown"],
  ["ME-25", "unsupported capability", ()=>eligibility(classify({productType:3}),"unsupported","diagnostic"), "unsupported"],
  ["ME-26", "read-only server diagnostic", ()=>eligibility(classify({productType:3}),"supported","diagnostic"), "read-only-eligible"],
  ["ME-27", "client maintenance still approval gated", ()=>eligibility(classify({productType:1,chassisEvidence:["desktop"],virtualizationEvidence:"physical",gui:true}),"supported","maintenance"), "requires-separate-action-approval"],
  ["ME-28", "guest maintenance blocked", ()=>eligibility(classify({productType:1,chassisEvidence:["desktop"],virtualizationEvidence:"guest",gui:true}),"supported","maintenance"), "blocked"],
  ["ME-29", "unknown operation fails closed", ()=>eligibility(classify({productType:1}),"supported","other"), "blocked"],
  ["ME-30", "invalid percent rejected", ()=>power({apiOK:true,flag:1,percent:101,enumeration:"complete",devices:[{}]}).aggregatePercent, null],
  ["ME-31", "partial enumeration not absence", ()=>power({apiOK:true,flag:128,enumeration:"partial",devices:[]}).observation, "unavailable"],
  ["ME-32", "headless client restricted", ()=>eligibility(classify({productType:1,chassisEvidence:["desktop"],virtualizationEvidence:"physical",gui:false}),"supported","maintenance"), "blocked"]
];
const results = cases.map(([id,description,fn,expected])=>{const actual=fn();return {id,description,expected,actual,pass:JSON.stringify(actual)===JSON.stringify(expected)};});
console.log(JSON.stringify(results,null,2));
if(results.some(r=>!r.pass)) process.exitCode=1;

