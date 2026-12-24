# Security research evidence completion — synthetic supplement
Unsigned; non-release research identifier SEC-RESEARCH-20261223-SYNTH-01.

Original check source and fixtures NOT RECOVERED. Research-repo comparison 2038831..c782a12b shows four added Markdown reports only. Code searches explorer/Sysmon/injection returned no results. Historical reports to-Muse/2026-12-23-explorer-service-review.md, injection-event-review.md, 634-sysmon-registration-blocker.md and 634-registry-transaction-diagnosis.md (same date prefix) describe tests, not source. Historical 12 controls, 176 assertions, six disk regressions and partial smoke are not reproduced. This supplement is NEW pure JavaScript, not original code or production Windows implementation. Executed in isolated JavaScript tool runtime; no OS access, no live event logs. Separate Linux runtime preflight found Node v22.16.0, no dotnet/csc/mcs on PATH. A-15 214 C# assertions NOT TESTED, no runtime/compiler, no install. Sysmon live access/positive event and registration NOT TESTED; historical 6801 rollback remains reported only. No gate opened.

Synthetic model results: 17/17; service 8/8; event 9/9. Expected fields are subset assertions; no live collector, signatures, Windows path canonicalization, XML parsing, service DLLs, memory integrity, retention proof or production integration tested. CoverageStart/End are synthetic input assertions, not inferred from event timestamps; an empty channel does not prove no compromise. At 500 records conservatively mark limited. No verdict or remediation.

Reproduce: extract source.js, fixtures.json, runner.js from the fenced sections exactly with trailing LF; concatenate source.js and runner.js into run.cjs, execute node run.cjs > results.json in scratch. Compare hashes. The runner is a reproduction recipe not independently executed on Node in this session; the same functions and assertion logic were executed in the isolated JS runtime.

Manifest (UTF-8 SHA-256, abc control passed):
```json
{
  "source": {
    "bytes": 2255,
    "hash": "d0bf31794688a665fae8689417a7396265abd97fcdda0e4836319feaf86bc54e"
  },
  "fixtures": {
    "bytes": 75068,
    "hash": "1d97d821a6d5d0a7b13bea1a702cbaa1df30ef187404c741b7248a3f76836672"
  },
  "results": {
    "bytes": 12724,
    "hash": "e0486f0bfc8fe2f7f7f649e3caf1568cfdc7dff67d0e5f36ea1054ec2577084a"
  },
  "runner": {
    "bytes": 472,
    "hash": "3d71b727f908ef50194279660df1390cd548161873c06852678a633824dcd8f1"
  }
}
```

## source.js
```js
function serviceReview(input) {
 const processes = new Map(input.processes.map(p=>[p.pid,p]));
 const normalize=p=>typeof p==="string"?p.replace(/\//g,"\\").toLowerCase():null;
 const rows=input.services.map(s=>{
   const p=processes.get(s.pid);
   const status=!p?"process-unavailable":p.started!==s.started?"stale-mapping":p.access!=="readable"||!p.path?"image-unreadable":normalize(p.path)===normalize(s.expected)?"location-consistent":"review-location";
   return {id:s.id,status};
 });
 const explorer=input.processes.filter(p=>p.role==="explorer").map(p=>({pid:p.pid,status:p.access!=="readable"||!p.path?"image-unreadable":normalize(p.path)===normalize(input.expectedExplorer)?"location-consistent":"review-location"}));
 const groups=[...new Set(input.services.map(s=>s.pid))].map(pid=>({pid,ids:input.services.filter(s=>s.pid===pid).map(s=>s.id)}));
 return {rows,explorer,groups,partial:!input.complete||[...rows,...explorer].some(x=>["process-unavailable","stale-mapping","image-unreadable"].includes(x.status)),verdict:null};
}

function eventReview(input) {
 const classes={blocked:0,audit:0,remoteThread:0,processTampering:0};
 const channels=input.channels.map(c=>{
   if(c.status!=="readable")return {id:c.id,status:c.status,count:0,malformed:0,limited:false,oldest:null,newest:null,partial:true};
   let malformed=0;const timestamps=[];const limited=c.records.length>=500||c.more===true;
   for(const e of c.records.slice(0,500)){
     if(!e||!Number.isFinite(e.time)||!Number.isInteger(e.eventId)){malformed++;continue;}
     if(e.time<input.start||e.time>input.end)continue;
     timestamps.push(e.time);
     if(c.id==="defender"&&e.rule==="office-injection"){if(e.eventId===1121)classes.blocked++;if(e.eventId===1122)classes.audit++;}
     if(c.id==="sysmon"){if(e.eventId===8)classes.remoteThread++;if(e.eventId===25)classes.processTampering++;}
   }
   const oldest=timestamps.length?Math.min(...timestamps):null,newest=timestamps.length?Math.max(...timestamps):null;
   return {id:c.id,status:c.status,count:timestamps.length,malformed,limited,oldest,newest,partial:limited||malformed>0||c.coverageStart!==input.start||c.coverageEnd!==input.end};
 });
 return {classes,channels,partial:channels.some(c=>c.partial),verdict:null};
}
```

## fixtures.json
```json
[
  [
    "S01",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "X:\\Windows\\explorer.exe",
          "role": "explorer"
        },
        {
          "pid": 2,
          "started": 20,
          "access": "readable",
          "path": "X:\\Windows\\host.exe"
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": true,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "rows": [
        {
          "id": "S1",
          "status": "location-consistent"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "partial": false,
      "verdict": null
    }
  ],
  [
    "S02",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "X:\\Windows\\explorer.exe",
          "role": "explorer"
        },
        {
          "pid": 2,
          "started": 20,
          "access": "readable",
          "path": "X:\\Windows\\host.exe"
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        },
        {
          "id": "S2",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": true,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1",
            "S2"
          ]
        }
      ],
      "partial": false,
      "verdict": null
    }
  ],
  [
    "S03",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "X:\\Windows\\explorer.exe",
          "role": "explorer"
        },
        {
          "pid": 2,
          "started": 20,
          "access": "readable",
          "path": "X:\\Windows\\host.exe"
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 19,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": true,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "rows": [
        {
          "id": "S1",
          "status": "stale-mapping"
        }
      ],
      "partial": true,
      "verdict": null
    }
  ],
  [
    "S04",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "X:\\Windows\\explorer.exe",
          "role": "explorer"
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": true,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "rows": [
        {
          "id": "S1",
          "status": "process-unavailable"
        }
      ],
      "partial": true
    }
  ],
  [
    "S05",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "X:\\Windows\\explorer.exe",
          "role": "explorer"
        },
        {
          "pid": 2,
          "started": 20,
          "access": "denied",
          "path": "X:\\Windows\\host.exe"
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": true,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "rows": [
        {
          "id": "S1",
          "status": "image-unreadable"
        }
      ],
      "partial": true
    }
  ],
  [
    "S06",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "X:\\Windows\\explorer.exe",
          "role": "explorer"
        },
        {
          "pid": 2,
          "started": 20,
          "access": "readable",
          "path": "X:\\Windows\\host.exe"
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": false,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "partial": true
    }
  ],
  [
    "S07",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "Y:\\Custom\\explorer.exe",
          "role": "explorer"
        },
        {
          "pid": 2,
          "started": 20,
          "access": "readable",
          "path": "X:\\Windows\\host.exe"
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": true,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "explorer": [
        {
          "pid": 1,
          "status": "review-location"
        }
      ],
      "verdict": null
    }
  ],
  [
    "S08",
    "service",
    {
      "processes": [
        {
          "pid": 1,
          "started": 10,
          "access": "readable",
          "path": "X:\\Windows\\explorer.exe",
          "role": "explorer"
        },
        {
          "pid": 2,
          "started": 20,
          "access": "readable",
          "path": null
        }
      ],
      "services": [
        {
          "id": "S1",
          "pid": 2,
          "started": 20,
          "expected": "X:\\Windows\\host.exe"
        }
      ],
      "complete": true,
      "expectedExplorer": "X:\\Windows\\explorer.exe"
    },
    {
      "rows": [
        {
          "id": "S1",
          "status": "image-unreadable"
        }
      ],
      "partial": true
    }
  ],
  [
    "E01",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "defender",
          "records": [
            {
              "eventId": 1121,
              "time": 100,
              "rule": "office-injection"
            },
            {
              "eventId": 1122,
              "time": 100,
              "rule": "office-injection"
            }
          ],
          "status": "readable",
          "coverageStart": 0,
          "coverageEnd": 604800
        },
        {
          "id": "sysmon",
          "records": [
            {
              "eventId": 8,
              "time": 100,
              "rule": "office-injection"
            },
            {
              "eventId": 25,
              "time": 100,
              "rule": "office-injection"
            }
          ],
          "status": "readable",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "classes": {
        "blocked": 1,
        "audit": 1,
        "remoteThread": 1,
        "processTampering": 1
      },
      "partial": false,
      "verdict": null
    }
  ],
  [
    "E02",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "sysmon",
          "records": [],
          "status": "absent",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "partial": true,
      "verdict": null,
      "channels": [
        {
          "id": "sysmon",
          "status": "absent",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ]
    }
  ],
  [
    "E03",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "sysmon",
          "records": [],
          "status": "disabled",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "partial": true,
      "verdict": null,
      "channels": [
        {
          "id": "sysmon",
          "status": "disabled",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ]
    }
  ],
  [
    "E04",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "sysmon",
          "records": [],
          "status": "denied",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "partial": true,
      "verdict": null,
      "channels": [
        {
          "id": "sysmon",
          "status": "denied",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ]
    }
  ],
  [
    "E05",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "sysmon",
          "records": [],
          "status": "readable",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "partial": false,
      "verdict": null
    }
  ],
  [
    "E06",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "sysmon",
          "records": [
            {
              "eventId": 8,
              "time": 0,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 1,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 2,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 3,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 4,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 5,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 6,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 7,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 8,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 9,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 10,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 11,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 12,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 13,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 14,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 15,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 16,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 17,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 18,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 19,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 20,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 21,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 22,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 23,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 24,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 25,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 26,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 27,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 28,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 29,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 30,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 31,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 32,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 33,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 34,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 35,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 36,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 37,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 38,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 39,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 40,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 41,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 42,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 43,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 44,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 45,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 46,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 47,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 48,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 49,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 50,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 51,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 52,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 53,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 54,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 55,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 56,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 57,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 58,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 59,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 60,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 61,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 62,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 63,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 64,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 65,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 66,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 67,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 68,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 69,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 70,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 71,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 72,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 73,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 74,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 75,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 76,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 77,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 78,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 79,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 80,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 81,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 82,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 83,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 84,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 85,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 86,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 87,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 88,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 89,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 90,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 91,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 92,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 93,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 94,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 95,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 96,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 97,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 98,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 99,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 100,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 101,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 102,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 103,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 104,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 105,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 106,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 107,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 108,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 109,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 110,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 111,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 112,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 113,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 114,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 115,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 116,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 117,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 118,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 119,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 120,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 121,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 122,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 123,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 124,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 125,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 126,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 127,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 128,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 129,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 130,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 131,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 132,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 133,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 134,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 135,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 136,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 137,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 138,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 139,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 140,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 141,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 142,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 143,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 144,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 145,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 146,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 147,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 148,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 149,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 150,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 151,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 152,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 153,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 154,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 155,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 156,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 157,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 158,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 159,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 160,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 161,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 162,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 163,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 164,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 165,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 166,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 167,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 168,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 169,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 170,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 171,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 172,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 173,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 174,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 175,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 176,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 177,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 178,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 179,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 180,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 181,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 182,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 183,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 184,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 185,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 186,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 187,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 188,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 189,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 190,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 191,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 192,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 193,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 194,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 195,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 196,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 197,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 198,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 199,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 200,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 201,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 202,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 203,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 204,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 205,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 206,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 207,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 208,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 209,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 210,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 211,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 212,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 213,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 214,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 215,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 216,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 217,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 218,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 219,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 220,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 221,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 222,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 223,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 224,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 225,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 226,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 227,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 228,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 229,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 230,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 231,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 232,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 233,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 234,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 235,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 236,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 237,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 238,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 239,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 240,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 241,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 242,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 243,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 244,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 245,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 246,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 247,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 248,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 249,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 250,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 251,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 252,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 253,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 254,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 255,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 256,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 257,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 258,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 259,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 260,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 261,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 262,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 263,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 264,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 265,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 266,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 267,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 268,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 269,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 270,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 271,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 272,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 273,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 274,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 275,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 276,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 277,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 278,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 279,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 280,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 281,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 282,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 283,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 284,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 285,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 286,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 287,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 288,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 289,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 290,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 291,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 292,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 293,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 294,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 295,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 296,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 297,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 298,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 299,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 300,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 301,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 302,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 303,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 304,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 305,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 306,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 307,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 308,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 309,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 310,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 311,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 312,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 313,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 314,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 315,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 316,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 317,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 318,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 319,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 320,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 321,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 322,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 323,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 324,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 325,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 326,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 327,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 328,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 329,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 330,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 331,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 332,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 333,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 334,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 335,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 336,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 337,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 338,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 339,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 340,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 341,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 342,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 343,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 344,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 345,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 346,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 347,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 348,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 349,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 350,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 351,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 352,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 353,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 354,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 355,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 356,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 357,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 358,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 359,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 360,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 361,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 362,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 363,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 364,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 365,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 366,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 367,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 368,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 369,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 370,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 371,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 372,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 373,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 374,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 375,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 376,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 377,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 378,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 379,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 380,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 381,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 382,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 383,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 384,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 385,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 386,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 387,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 388,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 389,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 390,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 391,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 392,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 393,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 394,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 395,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 396,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 397,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 398,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 399,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 400,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 401,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 402,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 403,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 404,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 405,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 406,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 407,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 408,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 409,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 410,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 411,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 412,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 413,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 414,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 415,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 416,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 417,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 418,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 419,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 420,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 421,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 422,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 423,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 424,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 425,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 426,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 427,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 428,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 429,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 430,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 431,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 432,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 433,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 434,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 435,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 436,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 437,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 438,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 439,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 440,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 441,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 442,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 443,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 444,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 445,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 446,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 447,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 448,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 449,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 450,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 451,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 452,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 453,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 454,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 455,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 456,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 457,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 458,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 459,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 460,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 461,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 462,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 463,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 464,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 465,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 466,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 467,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 468,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 469,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 470,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 471,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 472,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 473,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 474,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 475,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 476,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 477,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 478,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 479,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 480,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 481,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 482,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 483,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 484,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 485,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 486,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 487,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 488,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 489,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 490,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 491,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 492,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 493,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 494,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 495,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 496,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 497,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 498,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 499,
              "rule": "office-injection"
            },
            {
              "eventId": 8,
              "time": 500,
              "rule": "office-injection"
            }
          ],
          "status": "readable",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 500,
        "processTampering": 0
      },
      "partial": true,
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 500,
          "malformed": 0,
          "limited": true,
          "oldest": 0,
          "newest": 499,
          "partial": true
        }
      ]
    }
  ],
  [
    "E07",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "sysmon",
          "records": [
            {
              "eventId": 8,
              "time": 200,
              "rule": "office-injection"
            }
          ],
          "status": "readable",
          "coverageStart": 100,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "partial": true,
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 1,
          "malformed": 0,
          "limited": false,
          "oldest": 200,
          "newest": 200,
          "partial": true
        }
      ]
    }
  ],
  [
    "E08",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "sysmon",
          "records": [
            null,
            {
              "eventId": 8
            },
            {
              "eventId": 8,
              "time": 100,
              "rule": "office-injection"
            }
          ],
          "status": "readable",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "partial": true,
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 1,
          "malformed": 2,
          "limited": false,
          "oldest": 100,
          "newest": 100,
          "partial": true
        }
      ]
    }
  ],
  [
    "E09",
    "event",
    {
      "start": 0,
      "end": 604800,
      "channels": [
        {
          "id": "defender",
          "records": [
            {
              "eventId": 1121,
              "time": 100,
              "rule": "other-rule"
            },
            {
              "eventId": 1122,
              "time": 604801,
              "rule": "office-injection"
            }
          ],
          "status": "readable",
          "coverageStart": 0,
          "coverageEnd": 604800
        }
      ]
    },
    {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "verdict": null
    }
  ]
]
```

## runner.js
```js
const fs = require('node:fs');
const fx = JSON.parse(fs.readFileSync('fixtures.json','utf8'));
const equal = (a,b)=>JSON.stringify(a)===JSON.stringify(b);
const results = fx.map(([id,kind,input,expected])=>{const observed=(kind==="service"?serviceReview:eventReview)(input);return {id,kind,expected,observed,pass:Object.keys(expected).every(k=>equal(expected[k],observed[k]))}});
console.log(JSON.stringify(results,null,2));
process.exitCode=results.every(r=>r.pass)?0:1;
```

## results.json
```json
[
  {
    "id": "S01",
    "kind": "service",
    "expected": {
      "rows": [
        {
          "id": "S1",
          "status": "location-consistent"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "partial": false,
      "verdict": null
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "location-consistent"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1"
          ]
        }
      ],
      "partial": false,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "S02",
    "kind": "service",
    "expected": {
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1",
            "S2"
          ]
        }
      ],
      "partial": false,
      "verdict": null
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "location-consistent"
        },
        {
          "id": "S2",
          "status": "location-consistent"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1",
            "S2"
          ]
        }
      ],
      "partial": false,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "S03",
    "kind": "service",
    "expected": {
      "rows": [
        {
          "id": "S1",
          "status": "stale-mapping"
        }
      ],
      "partial": true,
      "verdict": null
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "stale-mapping"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1"
          ]
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "S04",
    "kind": "service",
    "expected": {
      "rows": [
        {
          "id": "S1",
          "status": "process-unavailable"
        }
      ],
      "partial": true
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "process-unavailable"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1"
          ]
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "S05",
    "kind": "service",
    "expected": {
      "rows": [
        {
          "id": "S1",
          "status": "image-unreadable"
        }
      ],
      "partial": true
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "image-unreadable"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1"
          ]
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "S06",
    "kind": "service",
    "expected": {
      "partial": true
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "location-consistent"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1"
          ]
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "S07",
    "kind": "service",
    "expected": {
      "explorer": [
        {
          "pid": 1,
          "status": "review-location"
        }
      ],
      "verdict": null
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "location-consistent"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "review-location"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1"
          ]
        }
      ],
      "partial": false,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "S08",
    "kind": "service",
    "expected": {
      "rows": [
        {
          "id": "S1",
          "status": "image-unreadable"
        }
      ],
      "partial": true
    },
    "observed": {
      "rows": [
        {
          "id": "S1",
          "status": "image-unreadable"
        }
      ],
      "explorer": [
        {
          "pid": 1,
          "status": "location-consistent"
        }
      ],
      "groups": [
        {
          "pid": 2,
          "ids": [
            "S1"
          ]
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E01",
    "kind": "event",
    "expected": {
      "classes": {
        "blocked": 1,
        "audit": 1,
        "remoteThread": 1,
        "processTampering": 1
      },
      "partial": false,
      "verdict": null
    },
    "observed": {
      "classes": {
        "blocked": 1,
        "audit": 1,
        "remoteThread": 1,
        "processTampering": 1
      },
      "channels": [
        {
          "id": "defender",
          "status": "readable",
          "count": 2,
          "malformed": 0,
          "limited": false,
          "oldest": 100,
          "newest": 100,
          "partial": false
        },
        {
          "id": "sysmon",
          "status": "readable",
          "count": 2,
          "malformed": 0,
          "limited": false,
          "oldest": 100,
          "newest": 100,
          "partial": false
        }
      ],
      "partial": false,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E02",
    "kind": "event",
    "expected": {
      "partial": true,
      "verdict": null,
      "channels": [
        {
          "id": "sysmon",
          "status": "absent",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ]
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "sysmon",
          "status": "absent",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E03",
    "kind": "event",
    "expected": {
      "partial": true,
      "verdict": null,
      "channels": [
        {
          "id": "sysmon",
          "status": "disabled",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ]
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "sysmon",
          "status": "disabled",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E04",
    "kind": "event",
    "expected": {
      "partial": true,
      "verdict": null,
      "channels": [
        {
          "id": "sysmon",
          "status": "denied",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ]
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "sysmon",
          "status": "denied",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": true
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E05",
    "kind": "event",
    "expected": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "partial": false,
      "verdict": null
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 0,
          "malformed": 0,
          "limited": false,
          "oldest": null,
          "newest": null,
          "partial": false
        }
      ],
      "partial": false,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E06",
    "kind": "event",
    "expected": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 500,
        "processTampering": 0
      },
      "partial": true,
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 500,
          "malformed": 0,
          "limited": true,
          "oldest": 0,
          "newest": 499,
          "partial": true
        }
      ]
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 500,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 500,
          "malformed": 0,
          "limited": true,
          "oldest": 0,
          "newest": 499,
          "partial": true
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E07",
    "kind": "event",
    "expected": {
      "partial": true,
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 1,
          "malformed": 0,
          "limited": false,
          "oldest": 200,
          "newest": 200,
          "partial": true
        }
      ]
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 1,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 1,
          "malformed": 0,
          "limited": false,
          "oldest": 200,
          "newest": 200,
          "partial": true
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E08",
    "kind": "event",
    "expected": {
      "partial": true,
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 1,
          "malformed": 2,
          "limited": false,
          "oldest": 100,
          "newest": 100,
          "partial": true
        }
      ]
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 1,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "sysmon",
          "status": "readable",
          "count": 1,
          "malformed": 2,
          "limited": false,
          "oldest": 100,
          "newest": 100,
          "partial": true
        }
      ],
      "partial": true,
      "verdict": null
    },
    "pass": true
  },
  {
    "id": "E09",
    "kind": "event",
    "expected": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "verdict": null
    },
    "observed": {
      "classes": {
        "blocked": 0,
        "audit": 0,
        "remoteThread": 0,
        "processTampering": 0
      },
      "channels": [
        {
          "id": "defender",
          "status": "readable",
          "count": 1,
          "malformed": 0,
          "limited": false,
          "oldest": 100,
          "newest": 100,
          "partial": false
        }
      ],
      "partial": false,
      "verdict": null
    },
    "pass": true
  }
]
```

## Future feature register (non-release research)
1. Explorer executable search and running-image review — locate and compare accessible Explorer images without remediation.
2. Service host correlation — group shared hosts and report stale or unreadable mappings.
3. Injection-event evidence review — separate blocked, audit, remote-thread and process-tampering observations without a compromise verdict.
4. Sysmon evidence integration — read configured channels where permitted and disclose missing coverage.
5. Coverage accounting — report requested interval, observed timestamps, record caps and unavailable channels.
6. Protected-process evidence fallback — distinguish configured allowlisted host file checks from running-image identity and memory integrity.

6.3.4 retired as version designation; original records preserved. 6.2 shipping; 6.3.2 internal corrective only; PR #4 draft/unmerged; Gate D closed; no production keys, signing, installation, remediation or release. Original artifact recovery and independent native execution remain outstanding.
