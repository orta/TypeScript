///<reference path="fourslash.ts" />
// @noLib: true
// @Filename: Bar.ts
//// export const otherFile = "ok"

// @Filename: Foo.ts
//// /** {@link import("./Bar").otherFile}  */
//// const /*1*/hello = "world"
verify.baselineQuickInfo();
