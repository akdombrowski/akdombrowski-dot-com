// Run with node --test tests/session.test.mjs after pnpm build.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { encode } from "next-auth/jwt";

test("the public session excludes OAuth credentials even for legacy cookies", async (t) => {
  const secret = randomUUID();
  const origin = "http://127.0.0.1:39417";
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "39417"],
    {
      env: { ...process.env, AUTH_SECRET: secret, AUTH_URL: origin, AUTH_TRUST_HOST: "true" },
    },
  );
  t.after(async () => {
    if (server.kill()) await once(server, "exit");
  });
  const url = origin + "/api/auth/session";
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) assert.fail("Test server failed to start");
    if (await fetch(url).catch(() => null)) break;
    await delay(100);
  }
  const project = await fetch(origin + "/projects/kaptcha-me");
  assert.equal(project.status, 200);
  assert.equal(project.headers.get("x-frame-options"), "DENY");
  assert.equal(project.headers.get("x-content-type-options"), "nosniff");
  assert.match(project.headers.get("content-security-policy"), /frame-ancestors 'none'/);
  const demo = await fetch(origin + "/kaptcha-demo/index.html");
  assert.equal(demo.status, 200);
  assert.equal(demo.headers.get("x-frame-options"), "SAMEORIGIN");
  assert.match(demo.headers.get("content-security-policy"), /frame-ancestors 'self'/);
  const salt = "authjs.session-token";
  for (const provider of ["google", "calendly"]) {
    const token = {
      sub: "test-user",
      name: "Test User",
      email: "test@example.com",
      picture: null,
      provider,
      access_token: randomUUID(),
      refresh_token: randomUUID(),
      id_token: randomUUID(),
      user: { privateField: randomUUID() },
      calendlyAccount: { uri: randomUUID() },
    };
    const cookie = await encode({ token, secret, salt });
    const headers = { cookie: salt + "=" + cookie };
    const response = await fetch(url, { headers });
    assert.equal(response.status, 200);
    const session = await response.json();
    assert.deepEqual(Object.keys(session).sort(), ["expires", "user"]);
    assert.deepEqual(session.user, { name: token.name, email: token.email, image: null });
    if (provider === "calendly") {
      const stats = await fetch(origin + "/api/stats", { headers, redirect: "manual" });
      assert.equal(stats.status, 307);
      assert.equal(new URL(stats.headers.get("location")).pathname, "/api/auth/signin/google");
    }
  }
});
