function interpretPower(x) {
 const flag=x.apiOK===true&&Number.isInteger(x.flag)&&x.flag>=0&&x.flag<=255?x.flag:null;
 const rawPercent=x.apiOK===true&&Number.isInteger(x.percent)&&x.percent>=0&&x.percent<=100?x.percent:null;
 const decoded=flag===null||flag===255?null:{noSystemBattery:!!(flag&128),high:!!(flag&1),low:!!(flag&2),critical:!!(flag&4),charging:!!(flag&8),reserved:flag&112};
 const conflict=decoded!==null&&(decoded.reserved!==0||decoded.noSystemBattery&&!!(flag&15)||decoded.high&&(decoded.low||decoded.critical));
 const array=Array.isArray(x.devices)?x.devices:null;
 const good=array===null?[]:array.filter(d=>d!==null&&typeof d==="object"&&!Array.isArray(d));
 const malformed=array===null?null:array.length-good.length;
 const entries=good.map(d=>({kind:["internal","ups","other"].includes(d.kind)?d.kind:"unknown",percent:d.fresh===true&&d.attributionVerified===true&&Number.isInteger(d.percent)&&d.percent>=0&&d.percent<=100?d.percent:null}));
 const complete=x.fresh===true&&x.enumeration==="complete"&&array!==null&&malformed===0;
 const coverage=complete?"complete":good.length>0?"partial":"unavailable";
 const internal=entries.filter(e=>e.kind==="internal");
 const ups=entries.filter(e=>e.kind==="ups");
 // No per-device charge inferred from a system-wide percentage.
 const observation=conflict?"conflicting":complete?"complete":"incomplete";
 return {rawFlag:flag,decoded,rawPercent,observation,coverage,malformed,internalCount:internal.length,upsCount:ups.length,internalPercent:complete&&!conflict&&internal.length===1&&entries.length===1?internal[0].percent:null,upsPercent:!conflict&&ups.length===1?ups[0].percent:null};
}
const cases=[
  [
    "R-01",
    "UPS only raw 95 not attributed",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "percent": 95,
      "devices": [
        {
          "kind": "ups"
        }
      ]
    },
    "upsPercent",
    null
  ],
  [
    "R-02",
    "UPS direct evidence 0",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "percent": 95,
      "devices": [
        {
          "kind": "ups",
          "percent": 0,
          "fresh": true,
          "attributionVerified": true
        }
      ]
    },
    "upsPercent",
    0
  ],
  [
    "R-03",
    "UPS stale device",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "devices": [
        {
          "kind": "ups",
          "percent": 95,
          "fresh": false,
          "attributionVerified": true
        }
      ]
    },
    "upsPercent",
    null
  ],
  [
    "R-04",
    "UPS unknown attribution",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "devices": [
        {
          "kind": "ups",
          "percent": 95,
          "fresh": true
        }
      ]
    },
    "upsPercent",
    null
  ],
  [
    "R-05",
    "129 retains raw",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 129,
      "devices": []
    },
    "rawFlag",
    129
  ],
  [
    "R-06",
    "129 conflicting",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 129,
      "devices": []
    },
    "observation",
    "conflicting"
  ],
  [
    "R-07",
    "255 sentinel not decomposed",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 255,
      "devices": []
    },
    "decoded",
    null
  ],
  [
    "R-08",
    "128 no system battery bit",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 128,
      "devices": []
    },
    "decoded",
    {
      "noSystemBattery": true,
      "high": false,
      "low": false,
      "critical": false,
      "charging": false,
      "reserved": 0
    }
  ],
  [
    "R-09",
    "0 valid bitmask",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 0,
      "devices": []
    },
    "decoded",
    {
      "noSystemBattery": false,
      "high": false,
      "low": false,
      "critical": false,
      "charging": false,
      "reserved": 0
    }
  ],
  [
    "R-10",
    "malformed device preserves good UPS",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "devices": [
        null,
        {
          "kind": "ups"
        }
      ]
    },
    "upsCount",
    1
  ],
  [
    "R-11",
    "malformed device prevents complete coverage",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "devices": [
        null,
        {
          "kind": "ups"
        }
      ]
    },
    "coverage",
    "partial"
  ],
  [
    "R-12",
    "null only unavailable",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "devices": [
        null
      ]
    },
    "coverage",
    "unavailable"
  ],
  [
    "R-13",
    "malformed count retained",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "devices": [
        null,
        {
          "kind": "ups"
        },
        42
      ]
    },
    "malformed",
    2
  ],
  [
    "R-14",
    "mixed internal and UPS no aggregate",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "percent": 95,
      "devices": [
        {
          "kind": "internal"
        },
        {
          "kind": "ups"
        }
      ]
    },
    "internalPercent",
    null
  ],
  [
    "R-15",
    "single direct internal evidence",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "devices": [
        {
          "kind": "internal",
          "percent": 90,
          "fresh": true,
          "attributionVerified": true
        }
      ]
    },
    "internalPercent",
    90
  ],
  [
    "R-16",
    "conflict suppresses charge",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 129,
      "devices": [
        {
          "kind": "ups",
          "percent": 90,
          "fresh": true,
          "attributionVerified": true
        }
      ]
    },
    "upsPercent",
    null
  ],
  [
    "R-17",
    "API failure raw ignored",
    {
      "apiOK": false,
      "fresh": true,
      "enumeration": "complete",
      "flag": 1,
      "percent": 95,
      "devices": []
    },
    "rawPercent",
    null
  ],
  [
    "R-18",
    "reserved bit flagged",
    {
      "apiOK": true,
      "fresh": true,
      "enumeration": "complete",
      "flag": 16,
      "devices": []
    },
    "observation",
    "conflicting"
  ]
];
const results=cases.map(([id,description,input,key,expected])=>{const actual=interpretPower(input)[key];return{id,description,key,expected,actual,pass:JSON.stringify(actual)===JSON.stringify(expected)};});
console.log(JSON.stringify(results,null,2));
if(results.some(x=>!x.pass))process.exitCode=1;
