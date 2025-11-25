const http = require("http");
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.write("++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++\n");
  res.write("+                                                                      +\n");
  res.write("+              Malinao, Vevencio Jr.                                  +\n");
  res.write("+                       NT-4101                                        +\n");
  res.write("+                                                                      +\n");
  res.write("+   \"Go in those rooms where you think you don't belong, shine, and    +\n");
  res.write("+    make sure you assume your identity\"                               +\n");
  res.write("+                                                                      +\n");
  res.write("++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++\n");
  res.end();
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
