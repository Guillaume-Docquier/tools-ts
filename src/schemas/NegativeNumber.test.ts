import { describe, expect, it } from "vitest"
import { NegativeNumberSchema } from "./NegativeNumber.js"

describe("NegativeNumberSchema", () => {
  // Arrange
  it.each([-2, -0.5])("should accept %s", (value) => {
    // Act
    const parsed = NegativeNumberSchema.parse(value)

    // Assert
    expect(parsed).toBe(value)
  })

  // Arrange
  it.each([0, 0.5])("should reject %s", (value) => {
    // Act
    const result = NegativeNumberSchema.safeParse(value)

    // Assert
    expect(result.success).toBe(false)
  })
})
