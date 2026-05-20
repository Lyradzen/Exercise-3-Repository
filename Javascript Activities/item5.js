var color = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];
var o = ["th", "st", "nd", "rd"];

for (var row = 0; row < color.length; row++) {
  var ordinal;

  // Special handling for 1st, 2nd, 3rd
  if (row === 0) {
    ordinal = (row + 1) + o[1]; // 1st
  } else if (row === 1) {
    ordinal = (row + 1) + o[2]; // 2nd
  } else if (row === 2) {
    ordinal = (row + 1) + o[3]; // 3rd
  } else {
    ordinal = (row + 1) + o[0]; // th for others
  }

  console.log(ordinal + " choice is " + color[row] + ".");
}
