import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { verifyHmacSha256Signature } from "../lib/razorpay.ts";

const secret = "test_only_secret";
const body = '{"event":"payment.captured","payload":{"payment":{"entity":{"id":"pay_test"}}}}';
const signature = createHmac("sha256", secret).update(body).digest("hex");

test("accepts an authentic raw-body SHA-256 signature", () => {
  assert.equal(verifyHmacSha256Signature(body, signature, secret), true);
});

test("rejects a signature when the raw body changes", () => {
  assert.equal(verifyHmacSha256Signature(`${body} `, signature, secret), false);
});

test("rejects malformed and wrong-length signatures without throwing", () => {
  assert.equal(verifyHmacSha256Signature(body, "not-a-signature", secret), false);
  assert.equal(verifyHmacSha256Signature(body, "abcd", secret), false);
});

test("accepts hexadecimal signatures independent of letter case", () => {
  assert.equal(verifyHmacSha256Signature(body, signature.toUpperCase(), secret), true);
});
