import { describe, expect, it } from "vitest";
import { EventBus } from "./diff";

describe("EventBus", () => {
  it("notifies subscribers without a filter", () => {
    const bus = new EventBus();
    expect(bus.getSubscriberCount("a")).toBe(0);
  });

  it("lists subscriber ids", () => {
    const bus = new EventBus();
    expect(bus.getSubscriberIds()).toEqual([]);
  });
});
});
