var height = 5; // given (odd number)

for (var row = 0; row < height; row++) {
  var line = "";

  for (var col = 0; col < height; col++) {
    if (col === row || col === (height - 1 - row)) {
      line += "* ";
    } else {
      line += "  ";
    }
  }
  console.log(line.trimEnd());
}
