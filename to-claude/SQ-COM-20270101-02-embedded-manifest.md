Record: SQ-COM-20270101-02
Type: Independent Free 24P standard-user and display declaration review, January 1, 2027
Action requested: Codex integration review and Muse independent scoring, both pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Authenticated laptop acceptance, SIG-04, production identity, signing, installation and release remain open. OCLP remains halted.

The Direct and Store executables in both sealed packages request the caller's privilege level and have UI access disabled. Both declare per-monitor display awareness with the same fallback settings. Their embedded manifests match the same 879-byte source file and both recorded resource digests. No application or package changed.

Private regression f47bb60e07e7529672764a9fa8a8b809050d461a follows the executable resource table to the manifest. This distinguishes the selected declaration from identical text elsewhere in the image. The test rejected all three altered resource identifiers per edition even though the original manifest text remained present. Each edition also rejected six privilege-related changes and two display changes and accepted equivalent attribute ordering.

On Linux with Python 3.12.16, all 56 package evidence members, 52 device kit members and 13 source inputs matched. The committed test reproduced the same output on read-back. These results establish the declarations only. Native acceptance still requires separate observations of each approved image launching from a standard-user session without elevation and a layout check at the actual display scale on each target.
