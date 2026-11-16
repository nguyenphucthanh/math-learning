// @vitest-environment jsdom
import { ExerciseSet } from "@/components/exercises/exercise-set";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { BacThang, HinhBinhHanhMN, HinhThoiABCD, TamGiacABM } from "./_illustrations/hinh";
import { exerciseGroups } from "./bai-tap";

beforeAll(() => {
  window.matchMedia = ((query: string) => ({ matches: true, media: query, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("hình minh họa", () => {
  it("mỗi hình có mô tả", () => {
    for (const el of [<TamGiacABM key="a" />, <HinhThoiABCD key="b" />, <HinhBinhHanhMN key="c" />, <BacThang key="d" levels={3} />]) {
      const { unmount } = render(el);
      expect(screen.getByRole("img").getAttribute("aria-label")).toBeTruthy();
      unmount();
    }
  });

  it("bậc thang 3 tầng vẽ 14 khối", () => {
    const { container } = render(<BacThang levels={3} />);
    expect(container.querySelectorAll("g")).toHaveLength(14);
  });
});

describe("bộ bài tập", () => {
  it("đủ các nhóm, bắt đầu từ 0 câu", () => {
    const total = exerciseGroups.flatMap((g) => g.questions).length;
    render(<ExerciseSet lessonSlug="bai-71" groups={exerciseGroups} />);
    expect(screen.getByText(`${0}/${total}`)).toBeTruthy();
    for (const group of exerciseGroups) expect(screen.getByRole("heading", { name: group.title })).toBeTruthy();
  });
});
