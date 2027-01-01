Record: SQ-COM-20270101-03
Type: Independent Free 24P package content type regression, January 1, 2027
Action requested: Codex shared reader correction and Muse independent scoring, both pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Authenticated laptop acceptance, SIG-04, production identity, signing, installation and release remain open. OCLP remains halted.

Both sealed unsigned packages passed their original checks. The content type reader checks the mapping values but ignores the root name, accepts elements from unrelated XML namespaces and overlooks nested elements. In isolated memory tests it accepted five of eight malformed tables in each edition. These changes were tested after package identity verification. The results do not show a bypass of the archive hashes or acceptance by Windows.

Private regression b5870fd7db5c72d865649e630ab7dc573fc2ef13 checks the qualified element names, exact mappings and absence of nested content. It rejected all eight malformed tables per edition. Both readers accepted the originals and equivalent reordered tables. Shared reader acceptance requires those same results on both editions with the original package identity checks intact.

Linux with Python 3.12.16 verified 56 package evidence members, 52 device kit members and 13 source inputs. Temporary path aliases resolved Windows source names without editing the reader. The committed regression reproduced the results on read-back. No application or package changed.
