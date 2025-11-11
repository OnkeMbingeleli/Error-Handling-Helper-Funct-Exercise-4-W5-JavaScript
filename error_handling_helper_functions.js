   console.log("\n- VALIDATION TESTS -");
function validateUserInput(name, age, email) {
  try {
    if (!name || !age || !email) {
      throw new Error("All fields (name, age, email) are required.");
    }

    if (typeof name !== "string") throw new TypeError("Name must be a string.");
    if (typeof age !== "number") throw new TypeError("Age must be a number.");
    if (typeof email !== "string") throw new TypeError("Email must be a string.");

    if (age < 0 || age > 120) {
      throw new RangeError("Age must be between 0 and 120.");
    }

    if (!email.includes("@") || !email.includes(".")) {
      throw new Error("Invalid email address format.");
    }

    console.log("User input is valid!");
    return { name, age, email };
  } catch (error) {
    console.error("Validation Error:", error.message);
    return null;
  } finally {
    console.log("Validation process completed.\n");
  }
}
validateUserInput("OnkieMasiza", 25, "onkembingeleli05@gmail.com");
validateUserInput("", 30, "invalid.com");


console.log("\n- String Helpers -");
function demonstrateErrors(value) {
  try {
    if (typeof value !== "number") {
      throw new TypeError("Value must be a number.");
    }
    if (value < 0 || value > 100) {
      throw new RangeError("Value must be between 0 and 100.");
    }
    if (value === 17) {
      const unluckyError = new Error("17 is considered unlucky!");
      unluckyError.name = "UnluckyNumberError";
      throw unluckyError;
}

    console.log("Valid number:", value);
  } catch (error) {
    if (error.name === "UnluckyNumberError") {
      console.warn("Custom Warning:", error.message);
    } else if (error instanceof TypeError) {
      console.error("Type Error:", error.message);
    } else if (error instanceof RangeError) {
      console.error("Range Error:", error.message);
    } else {
      console.error("Unexpected Error:", error.message); }
      } finally {
   console.log("Error demonstration complete.\n");}}
   console.log("\n- Error Type -");demonstrateErrors("abc"); demonstrateErrors(-11); demonstrateErrors(17); demonstrateErrors(101);

const StringHelpers = {
    capitalize: function (str) {
    if (typeof str !== "string") throw new TypeError("Input must be a string.");
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();},
toKebabCase: function (str) { return str.replace(/\s+/g, "-").toLowerCase();},
reverse: function (str) { return str.split("").reverse().join("");},
};
console.log("Capitalize:", StringHelpers.capitalize("hello dear south afrricans"));
console.log("To Kebab Case:", StringHelpers.toKebabCase("Hello Dear South Africans This Is WebDeveloperAcademy"));
console.log("Reverse:",StringHelpers.reverse("Hello Dear South Africans This Is WebDeveloperAcademy"));


console.log("\n- Array Helpers -");
const ArrayHelpers = {
  sum: function (arr) {
    if (!Array.isArray(arr)) throw new TypeError("Input must be an array.");
    return arr.reduce((total, num) => total + num, 0);
  },

  max: function (arr) {
    if (!Array.isArray(arr)) throw new TypeError("Input must be an array.");
    return Math.max(...arr);
  },

  unique: function (arr) {
    if (!Array.isArray(arr)) throw new TypeError("Input must be an array.");
    return [...new Set(arr)];
  },
};
const numbers = [12, 24, 36, 48, 60, 12];
console.log("Sum:", ArrayHelpers.sum(numbers));
console.log("Max:", ArrayHelpers.max(numbers));
console.log("Unique:", ArrayHelpers.unique(numbers));

console.log("\n- END.-");
