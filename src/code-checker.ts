const args = process.argv[2];

if (!args) {
  console.log("Provide an argument");
  process.exit(1);
}

const imported = await import("./index.js");

switch (args) {
  case "1": {
    if (!imported || !("default" in imported) || !imported.default) {
      console.log("Failed to import module");
      break;
    }

    const func = imported.default;

    if (typeof func !== "function") {
      console.log("Module is not a function");
      break;
    }

    const duplicates = new Set();
    try {
      let success = true;
      for (let i = 1; i <= 6; i++) {
        const returned = func(i) as string;

        if (typeof returned !== "string") {
          console.log("Function did not return a string");
          success = false;
          break;
        }

        if (duplicates.has(returned)) {
          console.log("Function returned duplicate string");
          success = false;
          break;
        }

        if (i === 6) {
          if (returned !== "I don't know what you mean.") {
            console.log(
              "Function did not return expected string when unknown number is passed"
            );
            success = false;
            break;
          }
        }

        duplicates.add(returned);
      }

      if (success) console.log("Success! You have passed this test.");
    } catch (e) {
      console.log(e);
    }
    break;
  }

  default: {
    console.log("Invalid argument");
    process.exit(1);
  }
}
