/**
 * Les 41 cas de F2L (deux premières couches), paire à insérer à l'avant-droite : F2L_ALGS[n - 1].
 * Source : speedcubedb.com/a/3x3/F2L — chaque algorithme est vérifié par tests/algorithms.test.ts.
 */
export const F2L_ALGS: readonly string[] = [
  "U R U' R'", // 1
  "F R' F' R", // 2
  "F' U' F", // 3
  "R U R'", // 4
  "U' R U R' U2 R U' R'", // 5
  "U' r U' R' U R U r'", // 6
  "U' R U2 R' U' R U2 R'", // 7
  "r' U2 R2 U R2 U r", // 8
  "U' R U' R' U F' U' F", // 9
  "U' R U R' U R U R'", // 10
  "U' R U2 R' U F' U' F", // 11
  "R U' R' U R U' R' U2 R U' R'", // 12
  "M' U' R U R' U2 R U' r'", // 13
  "U' R U' R' U R U R'", // 14
  "R U R' U2 R U' R' U R U' R'", // 15
  "R U' R' U2 F' U' F", // 16
  "R U2 R' U' R U R'", // 17
  "F' U2 F U F' U' F", // 18
  "U R U2 R' U R U' R'", // 19
  "U' R U' R2 F R F' R U' R'", // 20
  "U2 R U R' U R U' R'", // 21
  "r U' r' U2 r U r'", // 22
  "U R U' R' U' R U' R' U R U' R'", // 23
  "F U R U' R' F' R U' R'", // 24
  "U' R' F R F' R U R'", // 25
  "U R U' R' F R' F' R", // 26
  "R U' R' U R U' R'", // 27
  "R U R' U' F R' F' R", // 28
  "R' F R F' U R U' R'", // 29
  "R U R' U' R U R'", // 30
  "U' R' F R F' R U' R'", // 31
  "U R U' R' U R U' R' U R U' R'", // 32
  "U' R U' R' U2 R U' R'", // 33
  "U R U R' U2 R U R'", // 34
  "U' R U R' U F' U' F", // 35
  "U F' U' F U' R U R'", // 36
  "R2 U2 F R2 F' U2 R' U R'", // 37
  "R U' R' U' R U R' U2 R U' R'", // 38
  "R U' R' U R U2 R' U R U' R'", // 39
  "r U' r' U2 r U r' R U R'", // 40
  "R U' R' r U' r' U2 r U r'", // 41
];
