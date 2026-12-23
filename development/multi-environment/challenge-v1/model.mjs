function resolveProfile(input) {
  const x=input && typeof input==="object" && !Array.isArray(input)?input:{};
  const role=x.productType===1?"client":x.productType===2?"domain-controller":x.productType===3?"server":"unknown";
  const known=[...new Set((Array.isArray(x.chassisEvidence)?x.chassisEvidence:[]).filter(v=>["portable","desktop","rack","other"].includes(v)))];
  const chassis=known.length===1?known[0]:known.length>1?"conflicting":"unknown";
  const virtualization=["physical","guest","conflicting"].includes(x.virtualizationEvidence)?x.virtualizationEvidence:"unknown";
  const profile=role==="server"||role==="domain-controller"?"server":role==="client"?({portable:"laptop",desktop:"desktop",rack:"client-rack",other:"client-other"})[chassis]||"client-unknown":"unknown";
  return {role,chassis,virtualization,profile,gui:x.gui===true?"available":x.gui===false?"unavailable":"unknown"};
}

function resolvePower(input) {
  const x=input && typeof input==="object" && !Array.isArray(input)?input:{};
  const flag=x.apiOK===true&&Number.isInteger(x.flag)&&x.flag>=0&&x.flag<=255?x.flag:null;
  const rawPercent=x.apiOK===true&&Number.isInteger(x.percent)&&x.percent>=0&&x.percent<=100?x.percent:null;
  // 0 is valid. 255 is the documented unknown sentinel. Unknown bits and no-battery-plus-status bits are not silently normalized.
  const flagState=flag===null||flag===255?"unknown":(flag&112)!==0||((flag&128)!==0&&flag!==128)?"invalid":flag===128?"absent":"present";
  const validRecord=d=>d!==null&&typeof d==="object"&&!Array.isArray(d);
  const validArray=Array.isArray(x.devices)&&x.devices.every(validRecord);
  const complete=x.enumeration==="complete"&&validArray&&x.fresh===true;
  const devices=validArray?x.devices:[];
  const sources=devices.map(d=>["internal","ups","other"].includes(d.kind)?d.kind:"unknown");
  const warnings=[];
  if(!validArray)warnings.push("missing-or-malformed-device-inventory");
  if(x.fresh!==true)warnings.push("inventory-freshness-unconfirmed");
  if(flagState==="invalid")warnings.push("invalid-battery-flag");
  let observation;
  if(!complete)observation="unavailable";
  else if(flagState==="invalid")observation="conflicting";
  else if(flagState==="absent"&&devices.length>0||flagState==="present"&&devices.length===0)observation="conflicting";
  else if(devices.length===0)observation=flagState==="absent"?"absent":"absence-unconfirmed";
  else observation="devices-observed";
  // Raw system percentage is retained only for a successful fresh API observation.
  // Never label it a specific device's percentage; individual device values need their own provider.
  const systemReportedPercent=x.fresh===true?rawPercent:null;
  const aggregatePercent=complete&&observation==="devices-observed"&&flagState==="present"?systemReportedPercent:null;
  return {observation,flagState,systemReportedPercent,aggregatePercent,aggregateLabel:aggregatePercent===null?null:"System-reported aggregate; device attribution unverified",sources,inventoryComplete:complete,warnings};
}

function resolveEligibility(input,capability,operation,context) {
  const profile=resolveProfile(input);
  const ctx=context&&typeof context==="object"?context:{};
  if(!["diagnostic","maintenance"].includes(operation))return "blocked";
  if(ctx.policyBlocked===true)return "blocked";
  if(operation==="maintenance"&&(profile.role!=="client"||!["laptop","desktop"].includes(profile.profile)||profile.virtualization!=="physical"||profile.gui!=="available"))return "blocked";
  if(capability==="unsupported")return "unsupported";
  if(capability!=="supported"||ctx.fresh!==true||ctx.providerAllowed!==true)return "unknown";
  if(operation==="diagnostic")return "read-only-eligible";
  // This is a UI hint only; it never grants execution authority.
  return "requires-separate-action-approval";
}

function resumeDecision(checkpoint, context) {
  const c=checkpoint||{},x=context||{};
  const validString=v=>typeof v==="string"&&v.length>0;
  const isHash=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
  if(!validString(c.machineId)||!validString(c.installationId)||!isHash(c.sourceHash)||!isHash(c.policyHash))return "hold-invalid-checkpoint";
  if(c.machineId!==x.machineId||c.installationId!==x.installationId||c.sourceHash!==x.sourceHash||c.policyHash!==x.policyHash)return "hold-identity-mismatch";
  if(c.jobKind!=="read-only"||c.safeResume!==true||c.pendingMutation!==false||c.cleanupVerified!==true)return "hold-manual-review";
  if(x.leaseExclusive!==true||x.authorizationCurrent!==true||x.standardUser!==true||x.environmentRevalidated!==true)return "hold-runtime-gate";
  return "eligible-read-only-resume";
}

export { resolveProfile, resolvePower, resolveEligibility, resumeDecision };
