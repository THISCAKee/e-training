import { describe, expect, it } from "vitest";
import {
  getLoginDestination,
  getSignOutCallbackUrl,
  withAppBasePath,
} from "./login-destination";

describe("getLoginDestination", () => {
  it("sends ADMIN to /admin", () => {
    expect(getLoginDestination("ADMIN", "/courses")).toBe("/admin");
  });

  it("keeps the current ORG_ADMIN destination", () => {
    expect(getLoginDestination("ORG_ADMIN", "/courses")).toBe("/");
  });

  it("lets USER follow a safe application path", () => {
    expect(getLoginDestination("USER", "/courses/1")).toBe("/courses/1");
  });

  it.each([
    "https://evil.example",
    "//evil.example",
    "/login",
    "/login/",
    "/login?next=/admin",
    "/login/?callbackUrl=%2F",
    "/etraining/login/?callbackUrl=%2F",
    "courses",
  ])("rejects unsafe callback %s", (callbackUrl) => {
    expect(getLoginDestination("USER", callbackUrl)).toBe("/");
  });

  it("sends a USER without a faculty to pick one first", () => {
    expect(getLoginDestination("USER", "/courses/1", true)).toBe(
      "/complete-profile?callbackUrl=%2Fcourses%2F1",
    );
  });
});

describe("getSignOutCallbackUrl", () => {
  it("returns /etraining/ when deployed under /etraining", () => {
    expect(getSignOutCallbackUrl("/etraining/admin", "")).toBe("/etraining/");
    expect(getSignOutCallbackUrl("/etraining", "")).toBe("/etraining/");
  });

  it("uses NEXT_PUBLIC_BASE_PATH when configured", () => {
    expect(getSignOutCallbackUrl("/admin", "/etraining")).toBe("/etraining/");
  });

  it("defaults to / on root deployment", () => {
    expect(getSignOutCallbackUrl("/courses", "")).toBe("/");
  });
});

describe("withAppBasePath", () => {
  it("prepends /etraining for relative destinations under /etraining", () => {
    expect(withAppBasePath("/dashboard", "/etraining/complete-profile", "")).toBe(
      "/etraining/dashboard",
    );
    expect(withAppBasePath("/etraining/courses", "/etraining/complete-profile", "")).toBe(
      "/etraining/courses",
    );
  });
});
