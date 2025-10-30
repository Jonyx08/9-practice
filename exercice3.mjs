import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function capitalizarPalabras(frase) {
  return frase
    .split(' ')
    .map(palabra => {
      return palabra.charAt(0).toUpperCase() + palabra.slice(1);
    })
    .join(' ');
}

rl.question('Ingrese una frase: ', (input) => {
  const resultado = capitalizarPalabras(input);
  console.log(`\nFrase capitalizada: ${resultado}`);
  rl.close();
});