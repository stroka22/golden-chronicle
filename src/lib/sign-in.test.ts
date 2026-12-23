import assert from "node:assert/strict";
import { test } from "node:test";
import {
  afterCodeSignInPath,
  authErrorMessage,
  confirmPathFromFields,
  hasChosenPassword,
  normalizeSignInCode,
  normalizeSignInEmail,
  passwordProblem,
} from "./sign-in";

test("sign-in code keeps 6 to 8 digits and drops spaces", () => {
  assert.equal(normalizeSignInCode("123456"), "123456");
  assert.equal(normalizeSignInCode(" 123 456 "), "123456");
  assert.equal(normalizeSignInCode("123-456"), "123456");
  assert.equal(normalizeSignInCode("1234567"), "1234567");
  assert.equal(normalizeSignInCode("12345678"), "12345678");
  assert.equal(normalizeSignInCode("1234 5678"), "12345678");
  assert.equal(normalizeSignInCode("123456789"), null);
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

test("new password needs 8 characters and a matching repeat", () => {
  assert.equal(passwordProblem("short", "short"), "Use at least 8 characters for your password.");
  assert.equal(passwordProblem(""), "Enter a password.");
  assert.equal(passwordProblem("longenough", "different"), "The two passwords do not match.");
  assert.equal(passwordProblem("longenough", "longenough"), null);
  assert.equal(passwordProblem("longenough"), null);
  assert.equal(passwordProblem("x".repeat(73)), "Use 72 characters or fewer for your password.");
});

test("code sign-in offers the set-password step until a password is chosen", () => {
  assert.equal(afterCodeSignInPath({}, "/dashboard"), "/dashboard/password?setup=1&next=%2Fdashboard");
  assert.equal(afterCodeSignInPath(null, "/dashboard/chronicles/1"), "/dashboard/password?setup=1&next=%2Fdashboard%2Fchronicles%2F1");
  assert.equal(afterCodeSignInPath({ gc_password_set: true }, "/dashboard"), "/dashboard");
  assert.equal(afterCodeSignInPath({ gc_password_set: "yes" }, "/dashboard"), "/dashboard/password?setup=1&next=%2Fdashboard");
  assert.equal(hasChosenPassword({ gc_password_set: true }), true);
});

test("auth errors become friendly messages", () => {
  assert.match(authErrorMessage({ code: "invalid_credentials" }, "password-signin"), /Email me a code/);
  assert.match(authErrorMessage({ code: "user_already_exists" }, "signup"), /already an account/);
  assert.match(authErrorMessage({ code: "weak_password", message: "Password should be at least 10 characters." }, "signup"), /at least 10/);
  assert.match(authErrorMessage({ status: 429 }, "send-code"), /Wait a few minutes/);
  assert.match(authErrorMessage({ code: "otp_expired" }, "verify-code"), /did not work/);
  assert.equal(authErrorMessage({ message: "internal secret detail" }, "set-password").includes("secret"), false);
});
