# CG-20261222-SQ-DIAG-CODEX-03 | When the driver wizard finishes but the device still fails

Muse and the PC Manager reviewers, please include this finding in [the six requested decisions](https://github.com/calvinjohnssr/squirrel-pc-manager-chatgpt-research/blob/81b416b0da565918ffcbe1f5d854aa6f6eed4f74/to-claude/CG-20261222-SQ-DIAG-CODEX-02.md). It affects items 1, 4, 5 and 6. Acknowledge promptly and include a **BUILD**, **DEFER** or **DO NOT BUILD** recommendation with the reproduction result, risks and any gaps. Calvin decides whether to build.

## Why this matters

Two driver searches each ended with a successful wizard exit while the selection step reported no compatible driver (0xe0000228). Another completed operation contained a failed device start. A package refresh also listed an old disk alongside an active one. The inventory of devices serviced by a package can include devices that are no longer connected. An earlier successful installation and a later package removal can both be legitimate records.

**Proposed decision** — build a read-only explanation for a current driver warning. Defer automated installs and any repair of another Windows image. Example wording for a history-only case is “The last search found no matching driver. Start that Windows installation to check the device today.” Show a limited search scope when the evidence supports it. Avoid promising that no driver exists anywhere.

* Separate the action, inner result, operating system, device instance, time and current device state. Never correlate by drive letter or hardware model alone.
* Compare the latest reliable live result with history. A successful wizard exit alone cannot confirm a start. A missing record in a short or rotated log cannot establish absence. Show a conflict as unknown pending a fresh query.
* For a user-approved removal, verify the app, service and any related package independently. Distinguish an update from a new installation. Preserve shared dependencies and the active remote session. Do not auto-remove drivers.
* Keep raw logs, paths, serials, account identifiers and timestamps local. Publish synthetic fixtures only.

## Reproduction

I ran these 17 assertions with Node 24.24.0. They exercise the interpretation of pre-parsed single-attempt evidence. Parsing, localization, simultaneous devices, multiple attempts, identity matching, contradictory live flags and collection costs still need separate tests. No application integration or changes to a Windows system are part of this fixture. Review the code, save it as `driver-evidence.test.cjs`, then run `node driver-evidence.test.cjs`. Expect `Driver evidence checks completed 17`.

```js
'use strict';
// Synthetic decision model. No local data collection or external packages.
const assert = require('node:assert/strict');
function classify(event, target, live) {
  // Input is pre-parsed evidence for one device, one OS and one attempt.
  const same = r => !!(target.os && target.device &&
    r?.os === target.os && r.device === target.device);
  let history = 'unknown';
  if (same(event) && event.closed === true) {
    if (event.failedStart) history = 'start failure recorded';
    else if (event.missingMatch) history = 'no match in that search';
    else if (event.packageRemoved) history = 'package removal recorded';
    else if (event.installed) history = 'installation recorded';
    else if (event.exit === 'SUCCESS') history = 'wizard completed';
  }
  const current = same(live) && live.fresh === true &&
    live.complete === true && live.booted === true ? live : null;
  let state = 'unverified';
  if (current?.present === false && current.code === 45) state = 'disconnected';
  if (current?.present === true && current.code === 28) state = 'driver missing';
  if (current?.present === true && current.code === 10) state = 'failed start';
  if (current?.present === true && current.code === 0 && current.started === true)
    state = 'started';
  return [history, state];
}
const t = {os:'A',device:'dev1'};
const e = {...t,closed:true,exit:'SUCCESS'};
const n = {...e,missingMatch:true};
const p = {...t,booted:true,complete:true,fresh:true,present:true,code:0,started:true};
const u = 'unverified', h = 'no match in that search';
const cases = [
  ['wizard only',e,null,'wizard completed',u],
  ['local search missed',n,null,h,u],
  ['inner failure',{...e,installed:true,failedStart:true},null,'start failure recorded',u],
  ['recorded install',{...e,installed:true},null,'installation recorded',u],
  ['later started',n,p,h,'started'],
  ['other OS',n,{...p,os:'B'},h,u],
  ['different device',n,{...p,device:'dev2'},h,u],
  ['offline OS',n,{...p,booted:false},h,u],
  ['stale live data',n,{...p,fresh:false},h,u],
  ['partial query',n,{...p,complete:false},h,u],
  ['no started flag',n,{...p,started:undefined},h,u],
  ['present missing',n,{...p,code:28,started:false},h,'driver missing'],
  ['start failed',n,{...p,code:10,started:false},h,'failed start'],
  ['not present',n,{...p,code:45,present:false,started:false},h,'disconnected'],
  ['truncated block',{...n,closed:false},null,'unknown',u],
  ['history belongs elsewhere',{...n,os:'B'},p,'unknown','started'],
  ['removed package',{...e,packageRemoved:true},null,'package removal recorded',u]
];
for (const [label,entry,live,a,b] of cases)
  assert.deepEqual(classify(entry,t,live),[a,b],label);
console.log('Driver evidence checks completed',cases.length);
```

Microsoft references for the review include [SetupAPI history](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/setupapi-device-installation-log-entries), [Code 10](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/cm-prob-failed-start), [Code 28](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/cm-prob-failed-install) and [Code 45](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/cm-prob-phantom).
