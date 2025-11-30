const fs = require('fs');
const readline = require('readline');

class Lertabuadaapp {

    static async main() {

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question("Digite um número: ", (input) => {
            const num = Number(input);

            if (isNaN(num)) {
                console.log("Por favor, digite um número válido");
                rl.close();
                return;
            }

            const filename = `tabuada_${num}.txt`;
            
            if (!fs.existsSync(filename)) {
                console.log(`O arquivo ${filename} não existe`);
                rl.close();
                return;
            }

            fs.readFile(filename, 'utf8', (err, data) => {
                if (err) {
                    console.error("Erro ao ler o arquivo:", err);
                } else {
                    console.log(`Conteúdo de ${filename}:\n`);
                    console.log(data);
                }
                rl.close();
            });
        });
    }
}

Lertabuadaapp.main();
