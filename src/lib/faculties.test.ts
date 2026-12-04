import { describe, expect, it } from "vitest";
import { isFacultyOrCollege, validateProfileChoice } from "./faculties";

const options = ["คณะวิทยาการสารสนเทศ", "กองกิจการนิสิต"];

describe("validateProfileChoice", () => {
  it("accepts a faculty and year for a student", () => {
    expect(
      validateProfileChoice(
        { faculty: "คณะวิทยาการสารสนเทศ", year: "2" },
        true,
        options,
      ),
    ).toEqual({ ok: true, faculty: "คณะวิทยาการสารสนเทศ", year: 2 });
  });

  it("accepts a listed unit for staff", () => {
    expect(
      validateProfileChoice({ faculty: "กองกิจการนิสิต", year: 3 }, false, options),
    ).toEqual({ ok: true, faculty: "กองกิจการนิสิต", year: null });
  });

  it("rejects a staff unit for a student", () => {
    expect(
      validateProfileChoice({ faculty: "กองกิจการนิสิต", year: 1 }, true, options),
    ).toEqual({ ok: false, error: "กรุณาเลือกคณะ/หน่วยงานจากรายการ" });
  });

  it.each([undefined, null, 42, "", "   ", "-", "คณะนอกระบบ", " คณะวิทยาการสารสนเทศ "])(
    "rejects faculty %s",
    (faculty) => {
      expect(
        validateProfileChoice({ faculty, year: 1 }, false, options),
      ).toMatchObject({ ok: false });
    },
  );

  it("rejects a name longer than the column allows", () => {
    expect(
      validateProfileChoice({ faculty: "ก".repeat(192) }, false, options),
    ).toEqual({ ok: false, error: "ชื่อคณะ/หน่วยงานยาวเกินไป" });
  });

  it.each([undefined, "", 0, 9, 1.5, "abc"])(
    "rejects student year %s",
    (year) => {
      expect(
        validateProfileChoice({ faculty: "คณะวิทยาการสารสนเทศ", year }, true, options),
      ).toEqual({ ok: false, error: "กรุณาเลือกชั้นปี" });
    },
  );
});

describe("isFacultyOrCollege", () => {
  it.each([
    ["คณะวิทยาศาสตร์", true],
    ["วิทยาลัยการเมืองการปกครอง", true],
    ["สำนักวิทยบริการ", false],
    ["วิทยาการสารสนเทศ", false],
    ["กองกิจการนิสิต", false],
  ])("%s → %s", (name, expected) => {
    expect(isFacultyOrCollege(name)).toBe(expected);
  });
});
