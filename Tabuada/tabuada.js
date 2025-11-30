const fs = require('fs');
const readline = require('readline');

class TabuadaApp {

    static async main() {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question("Digite um número: ", (input) => {
            const num = Number(input);

            if (isNaN(num)) {
                console.log("Por favor, digite um número");
                rl.close();
                return;
            }

            let tabuada = "";
            for (let i = 1; i <= 10; i++) {
                tabuada += `${num} x ${i} = ${num * i}\n`;
            }

            const filename = `tabuada_${num}.txt`;

            fs.writeFile(filename, tabuada, (err) => {
                if (err) {
                    console.error("Erro ao salvar o arquivo:", err);
                } else {
                    console.log(`Tabuada salva com sucesso no arquivo: ${filename}`);
                }
                rl.close();
            });
        });
    }
}

TabuadaApp.main();

