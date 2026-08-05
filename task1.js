const readline = require("node:readline");

const reader = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function nameGenerator() {
  const surnames = [
    "White",
    "Pinkman",
    "Fring",
    "Schrader",
    "Salamanca",
    "Ehrmantraut",
    "Goodman",
  ];

  reader.question("Enter first name: ", (Name) => {
    let nameSmall = "";
    let alias = [];
    if (!Name) {
      console.log("Cannot be an empty string");
      reader.close();
    } else {
      reader.question(
        "Enter the characters you want from your name: ",
        (nums) => {
          reader.question(
            "Enter the number of aliases you want: ",
            (aliasNum) => {
              if (aliasNum >= surnames.length) {
                console.log("Maximum 6 surnames");
                reader.close();
              } else {
                if (Name.length < nums) {
                  nameSmall = Name.slice(0, Name.length);
                } else {
                  nameSmall = Name.slice(0, nums);
                  console.log(nameSmall);
                }
                if (aliasNum > surnames.length) {
                  aliasNum = surnames.length;
                }
                console.log(aliasNum);
                for (let i = 0; i < aliasNum; i++) {
                  let randomNumber = Math.trunc(
                    Math.random() * (surnames.length - 1),
                  );
                  let tempAlias = nameSmall + " " + surnames[randomNumber];
                  if (alias.includes(tempAlias)) {
                    i--;
                  } else {
                    alias[i] = tempAlias;
                  }
                }
                console.log(alias);
                reader.question(
                  "Choose your name, using their indexes starting from 0: ",
                  (choice) => {
                    if (choice > alias.length) {
                      console.log("Invalid");
                      reader.close();
                    } else {
                      console.log(
                        `Glad to finally make your acquantaince MR. ${alias[choice]}`,
                      );
                      reader.close();
                    }
                  },
                );
              }
            },
          );
        },
      );
    }
  });
}
nameGenerator();
