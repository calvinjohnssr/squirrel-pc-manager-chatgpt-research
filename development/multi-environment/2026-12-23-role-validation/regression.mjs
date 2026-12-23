import assert from 'node:assert/strict';
import { classify, eligibility } from './model.mjs';

let count = 0;
for (const productType of [1, 2, 3, undefined, "1", [1], "constructor", "__proto__"]) {
  for (const chassisEvidence of [["portable"], ["desktop"], ["desktop","portable"], []]) {
    for (const virtualizationEvidence of ["physical","guest",undefined]) {
      for (const gui of [true,false,undefined]) {
        const p = classify({productType,chassisEvidence,virtualizationEvidence,gui});
        const expectedRole = new Map([[1,"client"],[2,"domain-controller"],[3,"server"]]).get(productType) ?? "unknown";
        assert.equal(p.role, expectedRole, JSON.stringify({productType}));
        const eligible = productType === 1 && chassisEvidence.length === 1 &&
          virtualizationEvidence === "physical" && gui === true;
        assert.equal(eligibility(p,"supported","maintenance"),
          eligible ? "requires-separate-action-approval" : "blocked");
        count++;
      }
    }
  }
}
console.log(count, "role and maintenance cases passed");
