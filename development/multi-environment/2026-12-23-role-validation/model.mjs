function classify(x) {
  const role = new Map([[1,"client"],[2,"domain-controller"],[3,"server"]]).get(x.productType) ?? "unknown";
  const clientChassis = new Set(["portable","desktop","rack","other"]);
  const observations = Array.isArray(x.chassisEvidence) ? x.chassisEvidence : [];
  const known = [...new Set(observations.filter(v=>clientChassis.has(v)))];
  const chassis = known.length===1 ? known[0] : known.length>1 ? "conflicting" : "unknown";
  const virtualization = ["physical","guest"].includes(x.virtualizationEvidence) ? x.virtualizationEvidence : "unknown";
  const profile = role==="server" || role==="domain-controller" ? "server" : role==="client" && chassis==="portable" ? "laptop" : role==="client" && chassis==="desktop" ? "desktop" : "unknown";
  return {role,chassis,virtualization,profile,gui:x.gui===true?"available":x.gui===false?"unavailable":"unknown"};
}

function power(x) {
  const apiOK = x.apiOK===true;
  const flag = apiOK && Number.isInteger(x.flag) && x.flag>=0 && x.flag<=255 ? x.flag : null;
  const pct = apiOK && Number.isInteger(x.percent) && x.percent>=0 && x.percent<=100 ? x.percent : null;
  const flagState = flag===null || flag===255 ? "unknown" : (flag&128)!==0 ? "absent" : "present";
  const inventory = x.enumeration==="complete" && Array.isArray(x.devices) ? x.devices : null;
  const sources = inventory===null ? [] : inventory.map(d=>["internal","ups","other"].includes(d.kind)?d.kind:"unknown");
  let observation;
  if(inventory===null) observation="unavailable";
  else if(flagState==="absent" && inventory.length>0) observation="conflicting";
  else if(flagState==="present" && inventory.length===0) observation="conflicting";
  else if(inventory.length===0 && flagState==="absent") observation="absent";
  else if(inventory.length===0) observation="absence-unconfirmed";
  else observation="devices-observed";
  return {observation,aggregatePercent:observation==="absent"||observation==="conflicting"||flagState==="absent"?null:pct,sources,flagState};
}

function eligibility(profile,capability,operation) {
  if(!["diagnostic","maintenance"].includes(operation))return "blocked";
  if(capability==="unsupported")return "unsupported";
  if(capability!=="supported")return "unknown";
  if(operation==="diagnostic")return "read-only-eligible";
  if(profile.role!=="client" || !["laptop","desktop"].includes(profile.profile) || profile.chassis==="conflicting" || profile.virtualization!=="physical" || profile.gui!=="available")return "blocked";
  return "requires-separate-action-approval";
}

export { classify, power, eligibility };

