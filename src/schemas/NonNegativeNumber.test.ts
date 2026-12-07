import { describe, expect, it } from "vitest"
import { NonNegativeNumberSchema } from "./NonNegativeNumber.js"

describe("NonNegativeNumberSchema", () => {
  // Arrange
  it.each([0, 0.5, 2])("should accept %s", (value) => {
    // Act
    const parsed = NonNegativeNumberSchema.parse(value)

    // Assert
    expect(parsed).toBe(value)
  })

  // Arrange
  it.each([-0.5])("should reject %s", (value) => {
    // Act
    const result = NonNegativeNumberSchema.safeParse(value)

    // Assert
    expect(result.success).toBe(false)
  })
})
