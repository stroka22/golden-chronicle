import assert from "node:assert/strict";
import { test } from "node:test";
import { confirmPathFromFields, normalizeSignInCode, normalizeSignInEmail } from "./sign-in";

test("sign-in code keeps 6 to 10 digits and drops spaces", () => {
  assert.equal(normalizeSignInCode("123456"), "123456");
  assert.equal(normalizeSignInCode(" 123 456 "), "123456");
  assert.equal(normalizeSignInCode("123-456"), "123456");
  assert.equal(normalizeSignInCode("12345"), null);
  assert.equal(normalizeSignInCode("12345a"), null);
  assert.equal(normalizeSignInCode(""), null);
  assert.equal(normalizeSignInCode(null), null);
});

test("sign-in email is trimmed and lowercased", () => {
  assert.equal(normalizeSignInEmail("  Brian@Example.com "), "brian@example.com");
  assert.equal(normalizeSignInEmail("not-an-email"), null);
});

test("confirm path is rebuilt as a same-site path", () => {
  assert.equal(
    confirmPathFromFields({ token_hash: "abc12345def", type: "magiclink", next: "/dashboard" }),
    "/auth/confirm?next=%2Fdashboard&token_hash=abc12345def&type=magiclink",
  );
  assert.equal(confirmPathFromFields({ code: "pkce_abc12345" }), "/auth/confirm?code=pkce_abc12345");
  assert.equal(confirmPathFromFields({ token_hash: "abc12345def", type: "magiclink", next: "//evil.com" }), "/auth/confirm?token_hash=abc12345def&type=magiclink");
  assert.equal(confirmPathFromFields({}), null);
  assert.equal(confirmPathFromFields({ token_hash: "<script>", type: "magiclink" }), null);
});
