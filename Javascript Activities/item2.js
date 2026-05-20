var height = 5;  // given
var row = 0;
while (row < height) {
  let spaces = 0;
  let line = "";
  while (spaces < row) {
    line += "  ";
    spaces++;
  }
  let stars = height - row;
  let col = 0;
  while (col < stars) {
    line += "* ";
    col++;
  }

  console.log(line.trimEnd());
  row++;
}
