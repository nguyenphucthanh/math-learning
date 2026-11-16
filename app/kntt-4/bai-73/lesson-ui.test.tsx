// @vitest-environment jsdom
import { ExerciseSet } from "@/components/exercises/exercise-set";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { ChuNhatThoi, CacHinhTo } from "./_illustrations/hinh";
import { exerciseGroups, hinhTo } from "./bai-tap";

beforeAll(() => {
  window.matchMedia = ((query: string) => ({ matches: true, media: query, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("hình minh họa", () => {
  it("hình chữ nhật và hình thoi: hai đa giác, tám nhãn đỉnh", () => {
    const { container } = render(<ChuNhatThoi />);
    expect(container.querySelectorAll("polygon")).toHaveLength(2);
    expect(Array.from(container.querySelectorAll("text")).map((t) => t.textContent).join("")).toBe("EFGHKLMN");
  });
  it("bốn hình A-D, hình đúng tô 3 phần", () => {
    const { container } = render(<CacHinhTo hinh={hinhTo.hinh} />);
    expect(screen.getByText("D")).toBeTruthy();
    expect(container.querySelectorAll("[data-to]")).toHaveLength(3 + 3 + 3 + 4);
  });
});

describe("bộ bài tập", () => {
  it("đủ các nhóm, bắt đầu từ 0 câu", () => {
    const total = exerciseGroups.flatMap((g) => g.questions).length;
    render(<ExerciseSet lessonSlug="bai-73" groups={exerciseGroups} />);
    expect(screen.getByText(`${0}/${total}`)).toBeTruthy();
    for (const group of exerciseGroups) expect(screen.getByRole("heading", { name: group.title })).toBeTruthy();
  });
});
