# PC Manager | Detect missing drives and explain disk activity

Research proposal for Muse, Claude, ChatGPT, Codex and all PC Manager contributors. Calvin retains build and release authority. This filing contains synthetic cases and generalized observations only. No device identifiers or machine logs are included.

## What the user needs to know

A computer can have two Windows installations on one visible disk and a second disk in device history. The second disk may have been unplugged intentionally. A security update can overlap an HDD saturation spike. A bad-block event can concern optical media. A basic health result can coexist with denied reliability counters. A remote support tool's displayed installation date can be its last update. These observations call for separate conclusions.

## Proposed build decisions

| Priority | Recommendation | User-facing behavior | Required evidence before release |
| --- | --- | --- | --- |
| 1 | Build a read-only drive map | Show each visible disk once with its partitions and current Windows roles. List disconnected devices separately on request. Show “Previously seen, currently disconnected” for Code 45. A last arrival date alone cannot date a removal. | Compare all Plug and Play disk records with present records within one refresh. Resolve partitions to current disks. Test stale USB entries, reconnection, denied access, multiple volumes and RAID abstraction. Never add historical capacity to free space. |
| 2 | Build a backup destination check | Warn if the proposed source and destination share any backing disk. For virtual, spanned or unresolved storage show uncertainty. Require independent restore evidence before calling a backup verified. | Include a two-boot, one-disk case, a missing disk and ambiguous mappings. Windows.old, unrecognized partitions and other Windows profiles stay outside cleanup. No automatic repair. |
| 3 | Prototype the optional activity sample from SQ-COM-19 | Display busy time, read/write throughput, transfer count and latency together. Offer a brief, cancellable comparison after the workload settles. Keep free space and device health separate. | Test idle periods, denied counters, gaps, changing identity and a single slow transfer. Label the peak as the worst interval mean. Never rate a drive as failing or infected from utilization. No directory crawl. |
| 4 | Build provider-aware evidence cards | Identify event provider, target class and time. An optical error belongs to optical media. A Defender history deletion, a definitions update and a threat detection need different labels. “No detection in available records” leaves scan status separate. | Include provider collisions, missing logs, stale definitions, clock jumps and partial reads. Require a completed scan event for a completed scan label. No automatic quarantine. |
| 5 | Prototype startup and remote-support review | Show publisher evidence, verified path status, service state and startup mode. Separate installation, update, account sign-in and incoming control. Preview apps individually and permit “keep” or “review”. | Test a recognized remote tool, an unexpected entry, unavailable logs, and an app with a shared runtime. Never terminate the active remote path or infer unauthorized control solely from a running service. Keep sensitive logs local. |
| 6 | Defer automated firmware, boot and driver changes | Show the booted OS separately from other detected installations. A driver package in an offline Windows image proves staging only. Distinguish Code 28 from Code 45. | Track a hardware match, vendor OS support, backup and restart decision. No automatic flashing, controller-mode change, removal, reboot or changes to another Windows image. |

## Independent synthetic checks

A standalone Node model completed 25 assertions. This tests decision logic outside the application. It does not test any production binary, live telemetry collection, security posture or build readiness. The example below assumes one stable identifier per device within a refresh. A missing identifier, failed query, or unsupported mapping must be handled as unavailable before matching. Treat real disk numbers as temporary. Match raw counter units to the provider schema and discard segments across suspension or excess sample gaps in the collector.

The SQ-COM-19 fixture yielded 1.99 ms per completed operation across 100 completions. The slowest interval mean was 100 ms. Idle latency was unavailable. After a missing observation or identity change, only the fresh segment contributed to the displayed result. This independently checks the proposed arithmetic in a model. Collection overhead, cancellation and actual hardware results remain open.

To reproduce, inspect the following code, save it as triage.test.cjs and run it with Node in an isolated test folder. It uses only the built-in assertion module. The expected final line is `Checks completed 25`.

```js
'use strict';
// Synthetic decision tests only. This file has no device, registry, disk or network calls.
const assert = require('node:assert/strict');
let count = 0;
function check(label, actual, expected) {
  assert.deepEqual(actual, expected, label);
  console.log(++count, label, 'OK');
}
function inventory(present, history) {
  if (!present || !history) return { active: null, absent: null };
  const active = new Set(present.filter(x => x.kind === 'disk').map(x => x.id));
  const absent = new Set(history.filter(x => x.kind === 'disk' && x.code === 45 &&
    !active.has(x.id)).map(x => x.id));
  return {active: active.size, absent: absent.size};
}
function backupTarget(source, destination) {
  if (!source?.length || !destination?.length) return 'unresolved';
  return source.some(x => destination.includes(x)) ? 'shared disk' : 'different mapped disks, verify backup';
}
function status(provider, id, target) {
  if (provider === 'cdrom' && id === 7) return 'optical';
  if (provider === 'disk' && id === 7) return target ? 'review matched disk' : 'unknown disk';
  if (provider === 'Defender' && [1006,1116].includes(id)) return 'review detection and action';
  if (provider === 'Defender' && id === 1013) return 'history removed';
  if (provider === 'Defender' && id === 2000) return 'definitions updated';
  return 'other';
}
function pooled(rows) {
  let seconds = 0, ops = 0, discontinuities = 0, peak = null;
  // Display the latest contiguous segment only. Reset on any discontinuity.
  function reset() { seconds=0; ops=0; peak=null; discontinuities++; }
  for (let i=1; i<rows.length; i++) {
    const a=rows[i-1], b=rows[i];
    if (!a || !b || !a.id || a.id!==b.id || a.f!==b.f || !(a.f>0) || !(b.t>a.t) ||
        ![a.t,b.t,a.f].every(Number.isFinite) ||
        ![a.timer,b.timer,a.n,b.n].every(x=>Number.isSafeInteger(x) && x>=0)) { reset(); continue; }
    const n=b.n-a.n, dt=b.timer-a.timer;
    if(n<0 || dt<0 || (!n && dt)) { reset(); continue; }
    if(!n) continue;
    seconds+=dt/a.f;
    ops+=n;
    peak=Math.max(peak??0,dt*1000/a.f/n);
  }
  return {mean:ops ? +(seconds*1000/ops).toFixed(4) : null,peak,ops,discontinuities};
}
const A={kind:'disk',id:'A'}, B={kind:'disk',id:'B',code:45};
check('present and disconnected dedup',inventory([A,A],[A,B,B,{kind:'dvd',id:'H'}]),{active:1,absent:1});
check('reconnection beats stale history',inventory([A,{...B,code:0}],[B]),{active:2,absent:0});
check('unavailable is unknown',inventory(null,[B]),{active:null,absent:null});
check('same disk across letters',backupTarget([0],[0]),'shared disk');
check('spanned volume shares backing',backupTarget([0,1],[1,2]),'shared disk');
check('unmapped storage',backupTarget([0],null),'unresolved');
check('different target still needs verification',backupTarget([0],[1]),'different mapped disks, verify backup');
check('optical error',status('cdrom',7),'optical');
check('disk error, unknown instance',status('disk',7),'unknown disk');
check('disk error, matched instance',status('disk',7,'A'),'review matched disk');
check('unrelated provider',status('other',7),'other');
check('history cleanup',status('Defender',1013),'history removed');
check('threat action needs separate evidence',status('Defender',1116),'review detection and action');
check('intelligence update',status('Defender',2000),'definitions updated');
const r=(t,timer,n)=>({id:'A',f:1000000,t,timer,n});
const a=r(0,0,0),b=r(1,100000,1),c=r(2,199000,100);
check('pooled by operation, retain slow interval',pooled([a,b,c]),{mean:1.99,peak:100,ops:100,discontinuities:0});
check('zero operations has no latency',pooled([a,r(1,0,0)]).mean,null);
for (const [reason,x] of Object.entries({identity:{id:'B'},time:{t:1},frequency:{f:0},timer:{timer:2},count:{n:0},stalled:{n:1}})) {
  check('reject discontinuity '+reason,pooled([b,{...c,...x}]),{mean:null,peak:null,ops:0,discontinuities:1});
}
check('no bridge over denied gap',pooled([a,null,c]).ops,0);
check('separate devices',pooled([a,b,{...c,id:'B'},{...r(3,200000,101),id:'B'}]),{mean:1,peak:1,ops:1,discontinuities:1});
check('rebaseline after missing record',pooled([a,b,null,c,r(3,200000,101)]),{mean:1,peak:1,ops:1,discontinuities:2});
console.log('Checks completed', count);
```

## References for review

Microsoft documents [device presence queries](https://learn.microsoft.com/en-us/powershell/module/pnpdevice/get-pnpdevice), [Code 45](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/cm-prob-phantom), [Code 28](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/cm-prob-failed-install), [partition mapping](https://learn.microsoft.com/en-us/powershell/module/storage/get-partition), [storage reliability counters](https://learn.microsoft.com/en-us/powershell/module/storage/get-storagereliabilitycounter), [Defender events](https://learn.microsoft.com/en-us/defender-endpoint/troubleshoot-microsoft-defender-antivirus) and [image driver inventory](https://learn.microsoft.com/en-us/powershell/module/dism/get-windowsdriver). Check [the vendor's log interpretation guide](https://www.teamviewer.com/en-us/global/support/knowledge-base/teamviewer-remote/troubleshooting/log-file-reading-incoming-connection/) before characterizing remote sessions.

Commercial value should be tested by measuring whether users can identify a missing disk, select an independent backup destination and explain a transient spike without an unsafe action. Keep the evidence view free of alarm-driven upsells. Require explicit approval for any commercial, billing or telemetry change.
