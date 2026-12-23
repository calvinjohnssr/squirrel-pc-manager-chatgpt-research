function decideResume(checkpoint,runtime) {
 const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
 const id=v=>typeof v==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/.test(v);
 const hash=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
 const seq=v=>Number.isSafeInteger(v)&&v>=0;
 if(!object(checkpoint)||!object(runtime))return "HOLD_INVALID";
 const c=checkpoint,r=runtime;
 if(c.schemaVersion!==1||!id(c.machineId)||!id(c.installationId)||!id(c.jobId)||!id(c.jobType)||!hash(c.sourceHash)||!hash(c.policyHash)||!hash(c.inputHash)||!seq(c.sequence)||!hash(c.payloadHash))return "HOLD_INVALID";
 if(!object(r.expected)||!object(r.journal)||!object(r.lease)||!object(r.authorization))return "HOLD_UNVERIFIED";
 const e=r.expected,j=r.journal,l=r.lease,a=r.authorization;
 if(r.integrityVerified!==true||r.payloadVerified!==true||r.journalVerified!==true)return "HOLD_INTEGRITY";
 if(["machineId","installationId","jobId","jobType","sourceHash","policyHash","inputHash"].some(k=>c[k]!==e[k]))return "HOLD_IDENTITY";
 if(j.jobId!==c.jobId||!seq(j.sequence)||j.sequence!==c.sequence||j.payloadHash!==c.payloadHash)return "HOLD_JOURNAL_MISMATCH";
 if(j.terminal===true||c.phase==="completed"||c.phase==="cancelled")return "HOLD_TERMINAL";
 if(j.terminal!==false||!["checkpointed","interrupted"].includes(c.phase)||c.jobKind!=="read-only"||c.safeResume!==true||c.pendingMutation!==false||c.cleanupVerified!==true||c.effectClass!=="read-only")return "HOLD_MANUAL_REVIEW";
 if(l.ownedByCurrentProcess!==true||l.exclusiveVerified!==true||l.formerOwnerExcluded!==true||!id(l.leaseId)||l.jobId!==c.jobId||l.machineId!==c.machineId||l.installationId!==c.installationId)return "HOLD_LEASE";
 if(a.currentVerified!==true||a.jobId!==c.jobId||a.jobType!==c.jobType||a.inputHash!==c.inputHash||a.policyHash!==c.policyHash||a.allowsReadOnly!==true||r.jobTypeAllowlisted!==true)return "HOLD_AUTHORIZATION";
 if(r.standardUser!==true||r.environmentRevalidated!==true||r.targetRevalidated!==true||r.cancelRequested!==false)return "HOLD_RUNTIME";
 return "ELIGIBLE_READ_ONLY_RESUME";
}
const c={
  "schemaVersion": 1,
  "machineId": "fixture-laptop",
  "installationId": "fixture-windows",
  "jobId": "fixture-job-1",
  "jobType": "source-analysis",
  "sourceHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
  "sequence": 4,
  "payloadHash": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
  "phase": "checkpointed",
  "jobKind": "read-only",
  "effectClass": "read-only",
  "safeResume": true,
  "pendingMutation": false,
  "cleanupVerified": true
};
const r={
  "expected": {
    "machineId": "fixture-laptop",
    "installationId": "fixture-windows",
    "jobId": "fixture-job-1",
    "jobType": "source-analysis",
    "sourceHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
  },
  "integrityVerified": true,
  "payloadVerified": true,
  "journalVerified": true,
  "journal": {
    "jobId": "fixture-job-1",
    "sequence": 4,
    "payloadHash": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
    "terminal": false
  },
  "lease": {
    "leaseId": "fixture-lease",
    "ownedByCurrentProcess": true,
    "exclusiveVerified": true,
    "formerOwnerExcluded": true,
    "jobId": "fixture-job-1",
    "machineId": "fixture-laptop",
    "installationId": "fixture-windows"
  },
  "authorization": {
    "currentVerified": true,
    "jobId": "fixture-job-1",
    "jobType": "source-analysis",
    "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "allowsReadOnly": true
  },
  "jobTypeAllowlisted": true,
  "standardUser": true,
  "environmentRevalidated": true,
  "targetRevalidated": true,
  "cancelRequested": false
};
const cases=[
  [
    "valid",
    {},
    {},
    "ELIGIBLE_READ_ONLY_RESUME"
  ],
  [
    "wrong schema",
    {
      "schemaVersion": 2
    },
    {},
    "HOLD_INVALID"
  ],
  [
    "missing job",
    {
      "jobId": null
    },
    {},
    "HOLD_INVALID"
  ],
  [
    "invalid payload hash",
    {
      "payloadHash": "bad"
    },
    {},
    "HOLD_INVALID"
  ],
  [
    "negative sequence",
    {
      "sequence": -1
    },
    {},
    "HOLD_INVALID"
  ],
  [
    "missing journal",
    {},
    {
      "journal": null
    },
    "HOLD_UNVERIFIED"
  ],
  [
    "torn checkpoint",
    {},
    {
      "integrityVerified": false
    },
    "HOLD_INTEGRITY"
  ],
  [
    "tampered payload",
    {},
    {
      "payloadVerified": false
    },
    "HOLD_INTEGRITY"
  ],
  [
    "unverified journal",
    {},
    {
      "journalVerified": false
    },
    "HOLD_INTEGRITY"
  ],
  [
    "wrong machine",
    {},
    {
      "expected": {
        "machineId": "other",
        "installationId": "fixture-windows",
        "jobId": "fixture-job-1",
        "jobType": "source-analysis",
        "sourceHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
      }
    },
    "HOLD_IDENTITY"
  ],
  [
    "wrong installation",
    {},
    {
      "expected": {
        "machineId": "fixture-laptop",
        "installationId": "other",
        "jobId": "fixture-job-1",
        "jobType": "source-analysis",
        "sourceHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
      }
    },
    "HOLD_IDENTITY"
  ],
  [
    "changed source",
    {},
    {
      "expected": {
        "machineId": "fixture-laptop",
        "installationId": "fixture-windows",
        "jobId": "fixture-job-1",
        "jobType": "source-analysis",
        "sourceHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
      }
    },
    "HOLD_IDENTITY"
  ],
  [
    "changed policy",
    {},
    {
      "expected": {
        "machineId": "fixture-laptop",
        "installationId": "fixture-windows",
        "jobId": "fixture-job-1",
        "jobType": "source-analysis",
        "sourceHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "policyHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
      }
    },
    "HOLD_IDENTITY"
  ],
  [
    "different arguments",
    {},
    {
      "expected": {
        "machineId": "fixture-laptop",
        "installationId": "fixture-windows",
        "jobId": "fixture-job-1",
        "jobType": "source-analysis",
        "sourceHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "inputHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      }
    },
    "HOLD_IDENTITY"
  ],
  [
    "different job",
    {},
    {
      "expected": {
        "machineId": "fixture-laptop",
        "installationId": "fixture-windows",
        "jobId": "other",
        "jobType": "source-analysis",
        "sourceHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"
      }
    },
    "HOLD_IDENTITY"
  ],
  [
    "stale sequence",
    {},
    {
      "journal": {
        "jobId": "fixture-job-1",
        "sequence": 5,
        "payloadHash": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
        "terminal": false
      }
    },
    "HOLD_JOURNAL_MISMATCH"
  ],
  [
    "uncommitted sequence",
    {},
    {
      "journal": {
        "jobId": "fixture-job-1",
        "sequence": 3,
        "payloadHash": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
        "terminal": false
      }
    },
    "HOLD_JOURNAL_MISMATCH"
  ],
  [
    "same sequence changed payload",
    {},
    {
      "journal": {
        "jobId": "fixture-job-1",
        "sequence": 4,
        "payloadHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "terminal": false
      }
    },
    "HOLD_JOURNAL_MISMATCH"
  ],
  [
    "terminal journal",
    {},
    {
      "journal": {
        "jobId": "fixture-job-1",
        "sequence": 4,
        "payloadHash": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
        "terminal": true
      }
    },
    "HOLD_TERMINAL"
  ],
  [
    "cancelled",
    {
      "phase": "cancelled"
    },
    {},
    "HOLD_TERMINAL"
  ],
  [
    "pending mutation",
    {
      "pendingMutation": true
    },
    {},
    "HOLD_MANUAL_REVIEW"
  ],
  [
    "cleanup unknown",
    {
      "cleanupVerified": null
    },
    {},
    "HOLD_MANUAL_REVIEW"
  ],
  [
    "mutation effect",
    {
      "effectClass": "mutation"
    },
    {},
    "HOLD_MANUAL_REVIEW"
  ],
  [
    "former lease owner not excluded",
    {},
    {
      "lease": {
        "leaseId": "fixture-lease",
        "ownedByCurrentProcess": true,
        "exclusiveVerified": true,
        "formerOwnerExcluded": false,
        "jobId": "fixture-job-1",
        "machineId": "fixture-laptop",
        "installationId": "fixture-windows"
      }
    },
    "HOLD_LEASE"
  ],
  [
    "wrong lease job",
    {},
    {
      "lease": {
        "leaseId": "fixture-lease",
        "ownedByCurrentProcess": true,
        "exclusiveVerified": true,
        "formerOwnerExcluded": true,
        "jobId": "other",
        "machineId": "fixture-laptop",
        "installationId": "fixture-windows"
      }
    },
    "HOLD_LEASE"
  ],
  [
    "nonexclusive lease",
    {},
    {
      "lease": {
        "leaseId": "fixture-lease",
        "ownedByCurrentProcess": true,
        "exclusiveVerified": false,
        "formerOwnerExcluded": true,
        "jobId": "fixture-job-1",
        "machineId": "fixture-laptop",
        "installationId": "fixture-windows"
      }
    },
    "HOLD_LEASE"
  ],
  [
    "expired authorization",
    {},
    {
      "authorization": {
        "currentVerified": false,
        "jobId": "fixture-job-1",
        "jobType": "source-analysis",
        "inputHash": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
        "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "allowsReadOnly": true
      }
    },
    "HOLD_AUTHORIZATION"
  ],
  [
    "authorization input mismatch",
    {},
    {
      "authorization": {
        "currentVerified": true,
        "jobId": "fixture-job-1",
        "jobType": "source-analysis",
        "inputHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "policyHash": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "allowsReadOnly": true
      }
    },
    "HOLD_AUTHORIZATION"
  ],
  [
    "job not allowlisted",
    {},
    {
      "jobTypeAllowlisted": false
    },
    "HOLD_AUTHORIZATION"
  ],
  [
    "elevated",
    {},
    {
      "standardUser": false
    },
    "HOLD_RUNTIME"
  ],
  [
    "stale environment",
    {},
    {
      "environmentRevalidated": false
    },
    "HOLD_RUNTIME"
  ],
  [
    "unvalidated target",
    {},
    {
      "targetRevalidated": false
    },
    "HOLD_RUNTIME"
  ],
  [
    "cancel request",
    {},
    {
      "cancelRequested": true
    },
    "HOLD_RUNTIME"
  ],
  [
    "interrupted read-only",
    {
      "phase": "interrupted"
    },
    {},
    "ELIGIBLE_READ_ONLY_RESUME"
  ],
  [
    "running phase",
    {
      "phase": "running"
    },
    {},
    "HOLD_MANUAL_REVIEW"
  ],
  [
    "unknown terminal state",
    {},
    {
      "journal": {
        "jobId": "fixture-job-1",
        "sequence": 4,
        "payloadHash": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd",
        "terminal": null
      }
    },
    "HOLD_MANUAL_REVIEW"
  ]
];
const result=cases.map(([description,dc,dr,expected],i)=>{const actual=decideResume({...c,...dc},{...r,...dr});return {id:'CP-'+String(i+1).padStart(2,'0'),description,expected,actual,pass:actual===expected};});
console.log(JSON.stringify(result,null,2));
if(result.some(x=>!x.pass))process.exitCode=1;
