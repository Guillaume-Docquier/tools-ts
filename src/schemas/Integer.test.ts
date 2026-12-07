import { describe, expect, it } from "vitest"
import { IntegerSchema } from "./Integer.js"

describe("IntegerSchema", () => {
  // Arrange
  it.each([-2, 0, 3])("should accept %s", (value) => {
    // Act
    const parsed = IntegerSchema.parse(value)

    // Assert
    expect(parsed).toBe(value)
  })

  // Arrange
  it.each([0.5])("should reject %s", (value) => {
    // Act
    const result = IntegerSchema.safeParse(value)

    // Assert
    expect(result.success).toBe(false)
  })
})
